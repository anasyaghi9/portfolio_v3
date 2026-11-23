"""An editor-friendly, permission-aware Django Admin for the public React portfolio.

All content is managed using the standard, authenticated Django Admin. There is
no second dashboard and no custom unauthenticated write endpoint.
"""
import csv

from django import forms
from django.conf import settings
from django.contrib import admin, messages
from django.db import models
from django.http import HttpResponse, HttpResponseRedirect
from django.urls import reverse
from django.utils.html import format_html

from . import models as m

admin.site.site_header = 'Portfolio Manager | إدارة البورتفوليو'
admin.site.site_title = 'Portfolio Admin'
admin.site.index_title = 'لوحة إدارة المحتوى | Content overview'


class BilingualForm(forms.ModelForm):
    """Give Arabic and English inputs the appropriate writing direction."""
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for key, field in self.fields.items():
            if key.endswith('_ar') or key == 'ar':
                field.widget.attrs.update({'dir': 'rtl', 'lang': 'ar', 'class': 'cms-localized-input'})
            elif key.endswith('_en') or key == 'en':
                field.widget.attrs.update({'dir': 'ltr', 'lang': 'en', 'class': 'cms-localized-input'})
            if isinstance(field.widget, forms.Textarea):
                field.widget.attrs.setdefault('rows', 4)


class LinesListForm(BilingualForm):
    """Edit JSON lists as one-item-per-line, without asking editors to write JSON."""
    list_fields = ()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for name in self.list_fields:
            old = self.fields[name]
            self.fields[name] = forms.CharField(
                label=old.label,
                required=False,
                widget=forms.Textarea(attrs={
                    'rows': 6, 'cols': 85,
                    'dir': 'rtl' if name.endswith('_ar') else 'ltr',
                    'lang': 'ar' if name.endswith('_ar') else 'en',
                }),
                help_text='عنصر واحد في كل سطر — One item per line. No JSON syntax.',
            )
            # An empty or newly created object is still a list, never the raw JSON string.
            current = getattr(self.instance, name, None)
            if isinstance(current, list):
                self.initial[name] = '\n'.join(str(part) for part in current)

    def clean(self):
        cleaned = super().clean()
        for name in self.list_fields:
            if name in cleaned:
                cleaned[name] = [line.strip() for line in cleaned[name].splitlines() if line.strip()]
        return cleaned


class PortfolioAdmin(admin.ModelAdmin):
    form = BilingualForm
    save_on_top = True
    list_per_page = 25
    change_form_template = 'admin/content_change_form.html'

    class Media:
        css = {'all': ('admin-content.css',)}


class SingletonAdmin(PortfolioAdmin):
    """Edit a site-level setting directly; prevent duplicates or deletion."""
    def has_add_permission(self, request):
        return super().has_add_permission(request) and not self.model.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        obj = self.model.objects.first()
        if obj:
            return HttpResponseRedirect(reverse(
                f'admin:{self.model._meta.app_label}_{self.model._meta.model_name}_change',
                args=[obj.pk],
            ))
        return self.add_view(request)


class OrderedAdmin(PortfolioAdmin):
    """Consistent filtering, ordering, and safe bulk visibility actions."""
    list_filter = ('published',)
    list_editable = ('position', 'published')
    ordering = ('position', 'pk')
    actions = ('publish_selected', 'hide_selected')

    @admin.action(description='إظهار العناصر المحددة | Publish selected')
    def publish_selected(self, request, queryset):
        count = queryset.update(published=True)
        self.message_user(request, f'{count} published / تم إظهار {count}', messages.SUCCESS)

    @admin.action(description='إخفاء العناصر المحددة | Hide selected')
    def hide_selected(self, request, queryset):
        count = queryset.update(published=False)
        self.message_user(request, f'{count} hidden / تم إخفاء {count}', messages.SUCCESS)


class MediaPreview:
    @staticmethod
    def image_preview(file):
        if not file:
            return '—'
        try:
            url = file.url
        except ValueError:
            return '—'
        return format_html(
            '<a href="{}" target="_blank" rel="noopener noreferrer" '
            'aria-label="Open full image"><img src="{}" class="cms-image-preview" alt="" loading="lazy"></a>',
            url, url,
        )


@admin.register(m.SiteProfile)
class ProfileAdmin(MediaPreview, SingletonAdmin):
    readonly_fields = ('photo_preview', 'logo_preview', 'favicon_preview')
    fieldsets = (
        ('English — الهوية باللغة الإنجليزية', {'fields': (
            'first_name_en', 'last_name_en', 'full_name_en', 'title_en',
            'hero_subtitle_en', 'hero_intro_en', 'hero_status_en', 'location_en',
        )}),
        ('العربية — Arabic identity', {'fields': (
            'first_name_ar', 'last_name_ar', 'full_name_ar', 'title_ar',
            'hero_subtitle_ar', 'hero_intro_ar', 'hero_status_ar', 'location_ar',
        ), 'classes': ('cms-arabic-section',)}),
        ('الصور والشعار | Profile & branding', {'fields': (
            'photo_preview', 'photo', 'logo_preview', 'logo_image',
            'favicon_preview', 'favicon', 'logo', 'photo_fallback_url',
        ), 'description': 'رفع صورة جديدة يستبدل الصورة المستخدمة بالموقع. Upload new media to change what visitors see.'}),
        ('السيرة الذاتية | Resume', {'fields': ('resume', 'resume_url'),
           'description': 'ملف PDF المرفوع له الأولوية على الرابط الاحتياطي | Uploaded PDF takes precedence.'}),
    )

    @admin.display(description='صورة الملف | Profile photo')
    def photo_preview(self, obj):
        return self.image_preview(obj.photo if obj else None)

    @admin.display(description='الشعار | Logo')
    def logo_preview(self, obj):
        return self.image_preview(obj.logo_image if obj else None)

    @admin.display(description='الأيقونة | Favicon')
    def favicon_preview(self, obj):
        return self.image_preview(obj.favicon if obj else None)


@admin.register(m.SocialLinks)
class SocialLinksAdmin(SingletonAdmin):
    fieldsets = (
        ('التواصل المباشر | Direct contact', {'fields': (
            'email', 'whatsapp_display', 'whatsapp_digits',
        )}),
        ('الروابط الخارجية | Social links', {'fields': ('linkedin', 'github', 'codeforces')}),
    )


@admin.register(m.AboutContent)
class AboutAdmin(SingletonAdmin):
    fieldsets = (
        ('English', {'fields': ('heading_en', 'text_en')}),
        ('العربية', {'fields': ('heading_ar', 'text_ar'), 'classes': ('cms-arabic-section',)}),
    )


@admin.register(m.AboutStat)
class AboutStatsAdmin(OrderedAdmin):
    list_display = ('label_en', 'label_ar', 'value', 'suffix', 'icon', 'position', 'published')
    search_fields = ('label_en', 'label_ar')
    fields = ('label_en', 'label_ar', 'value', 'suffix', 'icon', 'position', 'published')


@admin.register(m.Service)
class ServiceAdmin(OrderedAdmin):
    list_display = ('title_en', 'title_ar', 'icon', 'position', 'published')
    search_fields = ('title_en', 'title_ar', 'text_en', 'text_ar')
    fieldsets = (
        ('English', {'fields': ('title_en', 'text_en')}),
        ('العربية', {'fields': ('title_ar', 'text_ar'), 'classes': ('cms-arabic-section',)}),
        ('الظهور والترتيب | Display', {'fields': ('icon', 'position', 'published')}),
    )


class SkillGroupForm(LinesListForm):
    list_fields = ('items',)

    class Meta:
        model = m.SkillGroup
        fields = '__all__'


@admin.register(m.SkillGroup)
class SkillGroupAdmin(OrderedAdmin):
    form = SkillGroupForm
    list_display = ('title_en', 'title_ar', 'position', 'published')
    search_fields = ('title_en', 'title_ar')
    fields = ('title_en', 'title_ar', 'items', 'position', 'published')


class ProjectImageInline(MediaPreview, admin.TabularInline):
    model = m.ProjectImage
    extra = 1
    fields = ('image_preview', 'image', 'caption_en', 'caption_ar', 'position', 'published')
    readonly_fields = ('image_preview',)
    show_change_link = True

    @admin.display(description='معاينة | Preview')
    def image_preview(self, obj):
        return MediaPreview.image_preview(obj.image if obj else None)


class ProjectForm(LinesListForm):
    list_fields = ('features_en', 'features_ar', 'stack', 'tags')

    class Meta:
        model = m.Project
        fields = '__all__'

    def clean(self):
        cleaned = super().clean()
        # Public home highlights only completed projects. Prevent contradictory state.
        if cleaned.get('featured') and cleaned.get('status') == 'in-progress':
            self.add_error('featured', 'Featured projects must be completed / المشروع المميز يجب أن يكون مكتملًا.')
        return cleaned


@admin.register(m.Project)
class ProjectAdmin(MediaPreview, OrderedAdmin):
    form = ProjectForm
    inlines = (ProjectImageInline,)
    readonly_fields = ('image_preview', 'project_public_link')
    list_display = (
        'project_thumbnail', 'title_en', 'title_ar', 'slug', 'status',
        'featured', 'position', 'published', 'project_public_link',
    )
    list_display_links = ('title_en',)
    list_editable = ('featured', 'position', 'published')
    search_fields = ('title_en', 'title_ar', 'slug', 'short_en', 'short_ar')
    list_filter = ('published', 'featured', 'status')
    prepopulated_fields = {'slug': ('title_en',)}
    fieldsets = (
        ('أساسيات المشروع | Project setup', {'fields': (
            'title_en', 'title_ar', 'slug', 'status', 'featured',
            'published', 'position', 'project_public_link',
        )}),
        ('الصور | Media', {'fields': ('image_preview', 'image', 'thumb'),
                           'description': 'الصورة المرفوعة تظهر بدل الرسمة الافتراضية. أضف صور المعرض أسفل الصفحة.'}),
        ('English content', {'fields': (
            'short_en', 'overview_en', 'challenge_en', 'features_en', 'note_en',
        )}),
        ('المحتوى العربي', {'fields': (
            'short_ar', 'overview_ar', 'challenge_ar', 'features_ar', 'note_ar',
        ), 'classes': ('cms-arabic-section',)}),
        ('التقنيات والروابط | Technologies & links', {'fields': ('stack', 'tags', 'github', 'demo')}),
    )

    @admin.display(description='صورة | Image')
    def image_preview(self, obj):
        return MediaPreview.image_preview(obj.image if obj else None)

    @admin.display(description='صورة', empty_value='—')
    def project_thumbnail(self, obj):
        return MediaPreview.image_preview(obj.image if obj else None)

    @admin.display(description='رابط المعاينة | Preview')
    def project_public_link(self, obj):
        if not obj or not obj.pk:
            return 'احفظ المشروع أولًا | Save the project first'
        if not obj.published:
            return 'المشروع مخفي حاليًا | Hidden from the public website'
        url = f'{settings.PORTFOLIO_PUBLIC_URL}/#project-{obj.slug}'
        return format_html('<a href="{}" target="_blank" rel="noopener noreferrer">عرض المشروع ↗</a>', url)


@admin.register(m.ProjectImage)
class ProjectImageAdmin(MediaPreview, OrderedAdmin):
    list_display = ('image_thumbnail', 'project', 'caption_en', 'caption_ar', 'position', 'published')
    list_filter = ('published', 'project')
    search_fields = ('project__title_en', 'project__title_ar', 'caption_en', 'caption_ar')
    readonly_fields = ('image_preview',)
    fields = ('project', 'image_preview', 'image', 'caption_en', 'caption_ar', 'position', 'published')
    list_select_related = ('project',)

    @admin.display(description='صورة | Image')
    def image_preview(self, obj):
        return MediaPreview.image_preview(obj.image if obj else None)

    @admin.display(description='معاينة')
    def image_thumbnail(self, obj):
        return MediaPreview.image_preview(obj.image if obj else None)


@admin.register(m.Experience)
class ExperienceAdmin(OrderedAdmin):
    list_display = ('role_en', 'role_ar', 'org_en', 'period_en', 'position', 'published')
    search_fields = ('role_en', 'role_ar', 'org_en', 'org_ar')
    fieldsets = (
        ('English', {'fields': ('role_en', 'org_en', 'period_en', 'text_en')}),
        ('العربية', {'fields': ('role_ar', 'org_ar', 'period_ar', 'text_ar'), 'classes': ('cms-arabic-section',)}),
        ('الظهور | Display', {'fields': ('icon', 'position', 'published')}),
    )


@admin.register(m.Education)
class EducationAdmin(OrderedAdmin):
    list_display = ('degree_en', 'degree_ar', 'school_en', 'period_en', 'position', 'published')
    search_fields = ('degree_en', 'degree_ar', 'school_en', 'school_ar')
    fieldsets = (
        ('English', {'fields': ('degree_en', 'school_en', 'period_en')}),
        ('العربية', {'fields': ('degree_ar', 'school_ar', 'period_ar'), 'classes': ('cms-arabic-section',)}),
        ('الظهور | Display', {'fields': ('position', 'published')}),
    )


@admin.register(m.Certification)
class CertificationAdmin(OrderedAdmin):
    list_display = ('title_en', 'title_ar', 'issuer', 'platform', 'position', 'published')
    search_fields = ('title_en', 'title_ar', 'issuer', 'platform')
    fieldsets = (
        ('الشهادة | Certificate', {'fields': (
            'title_en', 'title_ar', 'issuer', 'platform', 'date', 'url',
        )}),
        ('الظهور | Display', {'fields': ('position', 'published')}),
    )


@admin.register(m.TestimonialSettings)
class TestimonialSettingsAdmin(SingletonAdmin):
    fields = ('is_placeholder',)


@admin.register(m.Testimonial)
class TestimonialAdmin(OrderedAdmin):
    list_display = ('name_en', 'name_ar', 'role_en', 'position', 'published')
    search_fields = ('name_en', 'name_ar', 'role_en', 'role_ar')
    fieldsets = (
        ('English', {'fields': ('name_en', 'role_en', 'quote_en')}),
        ('العربية', {'fields': ('name_ar', 'role_ar', 'quote_ar'), 'classes': ('cms-arabic-section',)}),
        ('الظهور | Display', {'fields': ('position', 'published')}),
    )


@admin.register(m.TechnologyTool)
class ToolAdmin(OrderedAdmin):
    list_display = ('name', 'icon', 'color_preview', 'position', 'published')
    search_fields = ('name', 'icon')
    fields = ('name', 'icon', 'color', 'position', 'published')

    @admin.display(description='اللون | Color')
    def color_preview(self, obj):
        return format_html('<span class="cms-color-swatch" style="background:{}"></span> {}', obj.color, obj.color)


@admin.register(m.HeroCode)
class HeroCodeAdmin(SingletonAdmin):
    formfield_overrides = {models.JSONField: {'widget': forms.Textarea(attrs={'rows': 16, 'cols': 96, 'dir': 'ltr'})}}
    fields = ('filename', 'lines')


@admin.register(m.InterfaceLabel)
class LabelAdmin(PortfolioAdmin):
    list_display = ('key', 'short_en', 'short_ar')
    search_fields = ('key', 'en', 'ar')
    ordering = ('key',)
    fields = ('key', 'en', 'ar')

    @admin.display(description='English')
    def short_en(self, obj):
        return obj.en[:90] + ('…' if len(obj.en) > 90 else '')

    @admin.display(description='العربية')
    def short_ar(self, obj):
        return obj.ar[:90] + ('…' if len(obj.ar) > 90 else '')


@admin.register(m.SectionVisibility)
class SectionAdmin(SingletonAdmin):
    fieldsets = (('إظهار / إخفاء أقسام الموقع | Toggle sections', {'fields': (
        'services', 'skills', 'projects', 'experience', 'education', 'testimonials', 'contact',
    )}),)


class AppearanceForm(BilingualForm):
    class Meta:
        model = m.Appearance
        fields = '__all__'
        widgets = {
            'accent': forms.TextInput(attrs={'type': 'color'}),
            'accent_bright': forms.TextInput(attrs={'type': 'color'}),
            'light_accent': forms.TextInput(attrs={'type': 'color'}),
            'light_accent_bright': forms.TextInput(attrs={'type': 'color'}),
        }


@admin.register(m.Appearance)
class AppearanceAdmin(SingletonAdmin):
    form = AppearanceForm
    fieldsets = (
        ('الوضع الداكن | Dark mode', {'fields': ('accent', 'accent_bright'),
            'description': 'لون التمييز واللون عند التفاعل للوضع الداكن (الأخضر).'}),
        ('الوضع الفاتح | Light mode', {'fields': ('light_accent', 'light_accent_bright'),
            'description': 'لون التمييز واللون عند التفاعل للوضع الفاتح (الأزرق). تظل الخلفية الرملية كما في نسخة React الجديدة.'}),
    )


def csv_safe(value):
    """Avoid CSV spreadsheet formula interpretation of untrusted visitor text."""
    value = str(value or '')
    if value.lstrip().startswith(('=', '+', '-', '@', '\t', '\r')):
        return "'" + value
    return value


@admin.register(m.ContactMessage)
class ContactMessageAdmin(PortfolioAdmin):
    list_display = ('name', 'email', 'type', 'received_at', 'is_read')
    list_filter = ('is_read', 'type', 'received_at')
    list_editable = ('is_read',)
    search_fields = ('name', 'email', 'message')
    readonly_fields = ('name', 'email', 'type', 'message', 'received_at')
    fields = ('name', 'email', 'type', 'message', 'received_at', 'is_read')
    ordering = ('-received_at',)
    date_hierarchy = 'received_at'
    actions = ('mark_as_read', 'mark_as_unread', 'export_csv')

    def has_add_permission(self, request):
        return False

    @admin.action(description='وضع علامة مقروء | Mark selected as read')
    def mark_as_read(self, request, queryset):
        count = queryset.update(is_read=True)
        self.message_user(request, f'{count} marked as read / تم تعيين {count} مقروءة', messages.SUCCESS)

    @admin.action(description='وضع علامة غير مقروء | Mark selected as unread')
    def mark_as_unread(self, request, queryset):
        count = queryset.update(is_read=False)
        self.message_user(request, f'{count} marked as unread / تم تعيين {count} غير مقروءة', messages.SUCCESS)

    @admin.action(description='تصدير المحدد CSV | Export selected to CSV')
    def export_csv(self, request, queryset):
        response = HttpResponse(content_type='text/csv; charset=utf-8')
        response['Content-Disposition'] = 'attachment; filename="portfolio-messages.csv"'
        response.write('\ufeff')  # UTF-8 BOM for Arabic and Excel
        writer = csv.writer(response)
        writer.writerow(['Received at', 'Name', 'Email', 'Type', 'Message', 'Read'])
        for msg in queryset.order_by('-received_at'):
            writer.writerow([
                msg.received_at.isoformat(), csv_safe(msg.name), csv_safe(msg.email),
                csv_safe(msg.type), csv_safe(msg.message), 'Yes' if msg.is_read else 'No',
            ])
        return response
