"""Permission-aware home dashboard shortcuts and counters for Django Admin."""
from django.conf import settings
from django.contrib import admin
from django.urls import reverse

from . import models as m

# Friendly editor navigation instead of the default alphabetical list of 18 models.
GROUPS = (
    ('الموقع والهوية', 'Website identity', (
        (m.SiteProfile, 'الملف الشخصي', 'Names, headline, photo and resume'),
        (m.SocialLinks, 'روابط التواصل', 'Email, WhatsApp and social accounts'),
        (m.Appearance, 'المظهر', 'Accent colors'),
        (m.SectionVisibility, 'ظهور الأقسام', 'Show or hide home-page sections'),
    )),
    ('المشاريع والمهارات', 'Projects & skills', (
        (m.Project, 'المشاريع', 'Projects, descriptions and gallery images'),
        (m.Service, 'الخدمات', 'Services and icons'),
        (m.SkillGroup, 'مجموعات المهارات', 'Grouped technical skills'),
        (m.TechnologyTool, 'الأدوات', 'Technology icons and colors'),
    )),
    ('الخبرات والمعلومات', 'Experience & content', (
        (m.AboutContent, 'نبذة عني', 'About section in Arabic and English'),
        (m.AboutStat, 'إحصائيات', 'Numbers in the about section'),
        (m.Experience, 'الخبرات', 'Experience and timeline'),
        (m.Education, 'التعليم', 'Education entries'),
        (m.Certification, 'الشهادات', 'Certificates and verification links'),
    )),
    ('تجربة الزائر', 'Visitor experience', (
        (m.ContactMessage, 'رسائل الزوار', 'Inbox, search and CSV export'),
        (m.Testimonial, 'آراء العملاء', 'Testimonials, if verified'),
        (m.TestimonialSettings, 'حالة الآراء', 'Indicate demo/sample testimonials'),
        (m.InterfaceLabel, 'نصوص الواجهة', 'Navigation, labels and button text'),
        (m.HeroCode, 'نافذة الكود', 'Advanced code-window lines'),
    )),
)


def admin_dashboard(request):
    if request.path.rstrip('/') != '/admin' or not request.user.is_authenticated or not request.user.is_staff:
        return {}
    grouped = []
    for name_ar, name_en, items in GROUPS:
        visible_links = []
        for model, title, hint in items:
            model_admin = admin.site._registry.get(model)
            if model_admin is None or not model_admin.has_view_or_change_permission(request):
                continue
            visible_links.append({
                'name': title,
                'description': hint,
                'url': reverse(f'admin:{model._meta.app_label}_{model._meta.model_name}_changelist'),
            })
        if visible_links:
            grouped.append({'name_ar': name_ar, 'name_en': name_en, 'links': visible_links})

    result = {'portfolio_groups': grouped, 'portfolio_public_url': settings.PORTFOLIO_PUBLIC_URL}
    result['portfolio_show_projects'] = admin.site._registry[m.Project].has_view_or_change_permission(request)
    result['portfolio_show_services'] = admin.site._registry[m.Service].has_view_or_change_permission(request)
    result['portfolio_show_messages'] = admin.site._registry[m.ContactMessage].has_view_or_change_permission(request)
    if result['portfolio_show_projects']:
        result['portfolio_projects'] = {
            'published': m.Project.objects.filter(published=True).count(),
            'hidden': m.Project.objects.filter(published=False).count(),
        }
    if result['portfolio_show_services']:
        result['portfolio_services'] = m.Service.objects.filter(published=True).count()
    if result['portfolio_show_messages']:
        result['portfolio_unread'] = m.ContactMessage.objects.filter(is_read=False).count()
        result['portfolio_recent'] = m.ContactMessage.objects.filter(is_read=False).only(
            'id', 'name', 'email', 'received_at'
        )[:5]
        result['portfolio_message_url'] = reverse('admin:content_contactmessage_changelist')
    if admin.site._registry[m.TestimonialSettings].has_view_or_change_permission(request):
        setting = m.TestimonialSettings.objects.first()
        result['portfolio_testimonials_are_samples'] = setting.is_placeholder if setting else True
    result['portfolio_is_seeded'] = m.SiteProfile.objects.exists() if admin.site._registry[m.SiteProfile].has_view_or_change_permission(request) else None
    return result
