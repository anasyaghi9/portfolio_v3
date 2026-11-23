"""Run with: python manage.py test content"""
from io import StringIO
from django.core.management import call_command
from django.test import TestCase
from .models import ContactMessage, Project, Service, SiteProfile


class PortfolioContentTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('seed_portfolio', stdout=StringIO())

    def test_original_content_shape_and_both_languages(self):
        response = self.client.get('/api/v1/content/')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response['Cache-Control'], 'no-store')
        data = response.json()
        self.assertEqual(data['profile']['firstName']['en'], 'ANAS')
        self.assertEqual(data['profile']['firstName']['ar'], 'أنس')
        self.assertEqual(len(data['projects']), 4)
        self.assertEqual(len(data['services']), 6)
        self.assertEqual(data['projects'][0]['slug'], 'ticketing')
        self.assertIn('nav', data['ui'])
        self.assertIn('about', data['ui']['nav'])
        self.assertTrue(data['testimonials']['isPlaceholder'])

    def test_light_and_dark_theme_colors_and_new_toggle_labels(self):
        from .models import Appearance, InterfaceLabel, TechnologyTool
        data = self.client.get('/api/v1/content/').json()
        self.assertEqual(data['appearance'], {
            'accent': '#afe715', 'accentBright': '#c4f23c',
            'lightAccent': '#28539a', 'lightAccentBright': '#4777c5',
        })
        self.assertIn('themeToLight', data['ui']['nav'])
        self.assertIn('themeToDark', data['ui']['nav'])
        self.assertEqual(TechnologyTool.objects.get(name='GitHub').color, 'var(--text-strong)')
        appearance = Appearance.objects.first()
        appearance.light_accent = '#123456'
        appearance.accent = '#abcdef'
        appearance.save()
        data = self.client.get('/api/v1/content/').json()
        self.assertEqual(data['appearance']['lightAccent'], '#123456')
        self.assertEqual(data['appearance']['accent'], '#abcdef')
        self.assertEqual(data['appearance']['accentBright'], '#c4f23c')

    def test_sync_labels_preserves_existing_edits(self):
        from .models import InterfaceLabel
        label = InterfaceLabel.objects.get(key='nav.home')
        label.en = 'Custom home title'
        label.save()
        InterfaceLabel.objects.filter(key='nav.themeToLight').delete()
        call_command('sync_ui_labels', stdout=StringIO())
        self.assertTrue(InterfaceLabel.objects.filter(key='nav.themeToLight').exists())
        self.assertEqual(InterfaceLabel.objects.get(key='nav.home').en, 'Custom home title')

    def test_admin_changes_reach_public_api(self):
        profile = SiteProfile.objects.get(pk=1)
        profile.title_en = 'Django Engineer'
        profile.save()
        response = self.client.get('/api/v1/content/').json()
        self.assertEqual(response['profile']['title']['en'], 'Django Engineer')
        self.assertEqual(response['profile']['title']['ar'], 'مطوّر Backend')

    def test_hiding_content_and_reordering(self):
        first = Project.objects.get(slug='ticketing')
        first.published = False
        first.save()
        data = self.client.get('/api/v1/content/').json()
        self.assertNotIn('ticketing', [p['slug'] for p in data['projects']])
        obj = Service.objects.order_by('position')[0]
        obj.position = 999
        obj.save()
        data = self.client.get('/api/v1/content/').json()
        self.assertNotEqual(data['services'][0]['title']['en'], obj.title_en)

    def test_seed_cannot_overwrite_edits(self):
        profile = SiteProfile.objects.get(pk=1)
        profile.logo = 'TEST'
        profile.save()
        call_command('seed_portfolio', stdout=StringIO())
        self.assertEqual(SiteProfile.objects.get(pk=1).logo, 'TEST')

    def test_contact_valid_submission_and_spam_field(self):
        valid = {'name':'Visitor', 'email':'visitor@example.org', 'type':'api', 'message':'Please contact me.'}
        response = self.client.post('/api/v1/contact/', data=valid)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)
        valid['website'] = 'bottrap'
        response = self.client.post('/api/v1/contact/', data=valid)
        self.assertEqual(response.status_code, 201)
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_contact_rejects_invalid_values(self):
        response = self.client.post('/api/v1/contact/', data={
            'name': 'Test', 'email': 'bad-email', 'type': 'unknown', 'message': 'hi'
        })
        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_admin_requires_authentication(self):
        response = self.client.get('/admin/')
        self.assertEqual(response.status_code, 302)
        self.assertIn('/admin/login/', response['Location'])


class AdminExperienceTests(TestCase):
    """Regression tests for content editing, visibility and admin permissions."""
    @classmethod
    def setUpTestData(cls):
        from django.contrib.auth import get_user_model
        call_command('seed_portfolio', stdout=StringIO())
        cls.admin_user = get_user_model().objects.create_superuser(
            username='cms_admin', email='cms-admin@example.org', password='test-secure-password-456'
        )

    def setUp(self):
        self.client.force_login(self.admin_user)

    def test_color_inputs_are_separate_and_editable(self):
        from .models import Appearance
        from .admin import AppearanceForm
        appearance = Appearance.objects.first()
        form = AppearanceForm(instance=appearance)
        self.assertEqual(form.fields['light_accent'].widget.attrs['type'], 'color')
        self.assertEqual(form.fields['accent'].widget.attrs['type'], 'color')
        response = self.client.get(f'/admin/content/appearance/{appearance.pk}/change/')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'الوضع الفاتح')
        self.assertContains(response, 'light_accent_bright')

    def test_dashboard_has_shortcuts_and_live_counts(self):
        response = self.client.get('/admin/')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'لوحة إدارة البورتفوليو')
        self.assertContains(response, '/admin/content/project/')
        self.assertEqual(response.context['portfolio_projects']['published'], 4)
        self.assertTrue(response.context['portfolio_testimonials_are_samples'])

    def test_project_admin_languages_and_preview_link(self):
        project = Project.objects.get(slug='ticketing')
        response = self.client.get(f'/admin/content/project/{project.pk}/change/')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'المحتوى العربي')
        self.assertContains(response, f'#project-{project.slug}')
        from .admin import ProjectForm
        form = ProjectForm(instance=project)
        self.assertEqual(form.initial['features_en'], '\n'.join(project.features_en))
        self.assertEqual(form.fields['features_ar'].widget.attrs['dir'], 'rtl')
        self.assertEqual(form.fields['overview_en'].widget.attrs['dir'], 'ltr')

    def test_project_form_rejects_featured_while_in_progress(self):
        from django.forms.models import model_to_dict
        from .admin import ProjectForm
        project = Project.objects.get(slug='ticketing')
        data = model_to_dict(project)
        data['status'] = 'in-progress'
        data['featured'] = True
        for field in ProjectForm.list_fields:
            data[field] = '\n'.join(getattr(project, field))
        form = ProjectForm(data=data, instance=project)
        self.assertFalse(form.is_valid())
        self.assertIn('featured', form.errors)

    def test_bulk_hide_and_publish_affect_public_api(self):
        project = Project.objects.get(slug='ticketing')
        endpoint = '/admin/content/project/'
        result = self.client.post(endpoint, {
            'action': 'hide_selected', '_selected_action': [project.pk], 'index': 0,
        }, follow=True)
        self.assertEqual(result.status_code, 200)
        project.refresh_from_db()
        self.assertFalse(project.published)
        self.assertNotIn('ticketing', [p['slug'] for p in self.client.get('/api/v1/content/').json()['projects']])
        result = self.client.post(endpoint, {
            'action': 'publish_selected', '_selected_action': [project.pk], 'index': 0,
        }, follow=True)
        self.assertEqual(result.status_code, 200)
        project.refresh_from_db()
        self.assertTrue(project.published)

    def test_admin_message_export_sanitizes_spreadsheet_formula(self):
        from .models import ContactMessage
        msg = ContactMessage.objects.create(
            name='=SUM(1,1)', email='hello@example.org',
            type='other', message='@important data',
        )
        response = self.client.post('/admin/content/contactmessage/', {
            'action': 'export_csv', '_selected_action': [msg.pk], 'index': 0,
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response['Content-Type'], 'text/csv; charset=utf-8')
        self.assertIn("'=SUM(1,1)", response.content.decode('utf-8-sig'))
        self.assertIn("'@important data", response.content.decode('utf-8-sig'))

    def test_non_superuser_only_sees_allowed_shortcuts(self):
        from django.contrib.auth import get_user_model
        from django.contrib.auth.models import Permission
        viewer = get_user_model().objects.create_user(
            username='project_viewer', password='test-secure-password-456', is_staff=True
        )
        viewer.user_permissions.add(Permission.objects.get(
            content_type__app_label='content', codename='view_project'
        ))
        self.client.force_login(viewer)
        response = self.client.get('/admin/')
        self.assertEqual(response.status_code, 200)
        names = [link['name'] for group in response.context['portfolio_groups'] for link in group['links']]
        self.assertEqual(names, ['المشاريع'])
        self.assertNotContains(response, 'رسائل تحتاج متابعة')

    def test_singletons_cannot_be_deleted(self):
        from django.contrib import admin
        from django.test import RequestFactory
        from .models import SiteProfile
        request = RequestFactory().get('/admin/content/siteprofile/')
        request.user = self.admin_user
        model_admin = admin.site._registry[SiteProfile]
        self.assertFalse(model_admin.has_add_permission(request))
        self.assertFalse(model_admin.has_delete_permission(request, SiteProfile.objects.first()))
