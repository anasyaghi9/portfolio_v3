"""Database-backed, bilingual content for the existing React portfolio."""
from django.core.validators import FileExtensionValidator, RegexValidator
from django.db import models


hex_color = RegexValidator(r'^#[0-9a-fA-F]{6}$', 'Use a six-digit hex colour, e.g. #afe715')
tool_color = RegexValidator(r'^(#[0-9a-fA-F]{6}|var\(--text-strong\))$', 'Use #RRGGBB or var(--text-strong) for theme-aware icon colour')


class Singleton(models.Model):
    """Admin configuration that always uses primary key 1."""
    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def current(cls):
        return cls.objects.get_or_create(pk=1)[0]


class OrderedVisible(models.Model):
    position = models.PositiveIntegerField(default=0, db_index=True, help_text='Smaller numbers appear first')
    published = models.BooleanField(default=True, help_text='Hide this item from the public website when unchecked')

    class Meta:
        abstract = True
        ordering = ['position', 'pk']


class SiteProfile(Singleton):
    first_name_en = models.CharField(max_length=120, blank=True)
    first_name_ar = models.CharField(max_length=120, blank=True)
    last_name_en = models.CharField(max_length=120, blank=True)
    last_name_ar = models.CharField(max_length=120, blank=True)
    full_name_en = models.CharField(max_length=240)
    full_name_ar = models.CharField(max_length=240)
    logo = models.CharField(max_length=20, default='AY')
    logo_image = models.ImageField(upload_to='branding/', blank=True)
    favicon = models.ImageField(upload_to='branding/', blank=True)
    title_en = models.CharField(max_length=240, blank=True)
    title_ar = models.CharField(max_length=240, blank=True)
    hero_subtitle_en = models.CharField(max_length=400, blank=True)
    hero_subtitle_ar = models.CharField(max_length=400, blank=True)
    hero_intro_en = models.TextField(blank=True)
    hero_intro_ar = models.TextField(blank=True)
    hero_status_en = models.CharField(max_length=500, blank=True)
    hero_status_ar = models.CharField(max_length=500, blank=True)
    location_en = models.CharField(max_length=240, blank=True)
    location_ar = models.CharField(max_length=240, blank=True)
    photo = models.ImageField(upload_to='profiles/', blank=True)
    photo_fallback_url = models.CharField(max_length=500, default='/images/anas.webp', blank=True)
    resume = models.FileField(upload_to='resumes/', blank=True, validators=[FileExtensionValidator(['pdf'])])
    resume_url = models.CharField(max_length=500, blank=True, help_text='Optional external or static file URL when no PDF is uploaded')

    class Meta:
        verbose_name = 'Personal profile / الملف الشخصي'

    def __str__(self):
        return self.full_name_en


class SocialLinks(Singleton):
    email = models.EmailField()
    whatsapp_display = models.CharField(max_length=40, blank=True)
    whatsapp_digits = models.CharField(max_length=20, blank=True)
    linkedin = models.URLField(blank=True)
    github = models.URLField(blank=True)
    codeforces = models.URLField(blank=True)

    class Meta:
        verbose_name = 'Contact links / روابط التواصل'

    def __str__(self):
        return 'Contact links'


class AboutContent(Singleton):
    heading_en = models.TextField(blank=True)
    heading_ar = models.TextField(blank=True)
    text_en = models.TextField(blank=True)
    text_ar = models.TextField(blank=True)

    class Meta:
        verbose_name = 'About section / نبذة عني'

    def __str__(self):
        return 'About section'


class AboutStat(OrderedVisible):
    icon = models.CharField(max_length=60, default='terminal')
    value = models.PositiveIntegerField(default=0)
    suffix = models.CharField(max_length=15, blank=True)
    label_en = models.CharField(max_length=200)
    label_ar = models.CharField(max_length=200)

    def __str__(self):
        return self.label_en


class Service(OrderedVisible):
    icon = models.CharField(max_length=60, default='server')
    title_en = models.CharField(max_length=240)
    title_ar = models.CharField(max_length=240)
    text_en = models.TextField(blank=True)
    text_ar = models.TextField(blank=True)

    def __str__(self):
        return self.title_en


class SkillGroup(OrderedVisible):
    title_en = models.CharField(max_length=240)
    title_ar = models.CharField(max_length=240)
    items = models.JSONField(default=list, help_text='List of skills; edit one item per line in the Admin')

    def __str__(self):
        return self.title_en


class Project(OrderedVisible):
    STATUS = [('completed', 'Completed'), ('in-progress', 'In progress')]
    THUMB = [('generic', 'Neutral placeholder'), ('ticketing', 'Ticketing illustration'), ('social', 'Social illustration'),
             ('meals', 'Meals illustration'), ('lemon', 'Little Lemon illustration')]
    slug = models.SlugField(unique=True, max_length=150)
    status = models.CharField(max_length=20, choices=STATUS, default='completed')
    featured = models.BooleanField(default=False, help_text='Feature only completed projects on the home page')
    thumb = models.CharField(max_length=50, choices=THUMB, default='generic')
    image = models.ImageField(upload_to='projects/', blank=True, help_text='If uploaded, replaces the built-in illustration')
    title_en = models.CharField(max_length=240)
    title_ar = models.CharField(max_length=240)
    short_en = models.TextField(blank=True)
    short_ar = models.TextField(blank=True)
    overview_en = models.TextField(blank=True)
    overview_ar = models.TextField(blank=True)
    features_en = models.JSONField(default=list)
    features_ar = models.JSONField(default=list)
    challenge_en = models.TextField(blank=True)
    challenge_ar = models.TextField(blank=True)
    stack = models.JSONField(default=list)
    tags = models.JSONField(default=list)
    github = models.URLField(blank=True)
    demo = models.URLField(blank=True)
    note_en = models.TextField(blank=True)
    note_ar = models.TextField(blank=True)

    def __str__(self):
        return self.title_en


class ProjectImage(OrderedVisible):
    project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='gallery')
    image = models.ImageField(upload_to='project-gallery/')
    caption_en = models.CharField(max_length=240, blank=True)
    caption_ar = models.CharField(max_length=240, blank=True)

    def __str__(self):
        return f'{self.project.slug} - {self.position}'


class Experience(OrderedVisible):
    icon = models.CharField(max_length=60, default='briefcase')
    period_en = models.CharField(max_length=240)
    period_ar = models.CharField(max_length=240)
    role_en = models.CharField(max_length=240)
    role_ar = models.CharField(max_length=240)
    org_en = models.CharField(max_length=240)
    org_ar = models.CharField(max_length=240)
    text_en = models.TextField(blank=True)
    text_ar = models.TextField(blank=True)

    def __str__(self):
        return self.role_en


class Education(OrderedVisible):
    degree_en = models.CharField(max_length=240)
    degree_ar = models.CharField(max_length=240)
    school_en = models.CharField(max_length=240)
    school_ar = models.CharField(max_length=240)
    period_en = models.CharField(max_length=240)
    period_ar = models.CharField(max_length=240)

    def __str__(self):
        return self.degree_en


class Certification(OrderedVisible):
    issuer = models.CharField(max_length=160)
    platform = models.CharField(max_length=160, blank=True)
    title_en = models.CharField(max_length=240, blank=True)
    title_ar = models.CharField(max_length=240, blank=True)
    date = models.CharField(max_length=100, blank=True)
    url = models.URLField(blank=True)

    def __str__(self):
        return self.title_en or self.issuer


class TestimonialSettings(Singleton):
    is_placeholder = models.BooleanField(default=True, help_text='Show SAMPLE warning while the testimonials are examples')

    class Meta:
        verbose_name = 'Testimonial options / إعدادات الآراء'

    def __str__(self):
        return 'Testimonial options'


class Testimonial(OrderedVisible):
    name_en = models.CharField(max_length=200)
    name_ar = models.CharField(max_length=200)
    role_en = models.CharField(max_length=250, blank=True)
    role_ar = models.CharField(max_length=250, blank=True)
    quote_en = models.TextField()
    quote_ar = models.TextField()

    def __str__(self):
        return self.name_en


class TechnologyTool(OrderedVisible):
    name = models.CharField(max_length=150)
    icon = models.CharField(max_length=80, blank=True)
    color = models.CharField(max_length=40, default='#FFFFFF', validators=[tool_color],
                             help_text='Choose a #RRGGBB colour or var(--text-strong) for an icon that adapts to both themes')

    def __str__(self):
        return self.name


class HeroCode(Singleton):
    filename = models.CharField(max_length=250, blank=True)
    lines = models.JSONField(default=list, help_text='JSON syntax-highlighting tokens for the hero code window')

    class Meta:
        verbose_name = 'Hero code snippet / كود الواجهة'

    def __str__(self):
        return self.filename


class InterfaceLabel(models.Model):
    key = models.CharField(max_length=160, unique=True, help_text='Nested UI key such as nav.home')
    en = models.TextField(blank=True)
    ar = models.TextField(blank=True)

    class Meta:
        ordering = ['key']

    def __str__(self):
        return self.key


class SectionVisibility(Singleton):
    services = models.BooleanField(default=True)
    skills = models.BooleanField(default=True)
    projects = models.BooleanField(default=True)
    experience = models.BooleanField(default=True)
    education = models.BooleanField(default=True)
    testimonials = models.BooleanField(default=True)
    contact = models.BooleanField(default=True)

    class Meta:
        verbose_name = 'Visible sections / الأقسام الظاهرة'

    def __str__(self):
        return 'Visible sections'


class Appearance(Singleton):
    accent = models.CharField(max_length=7, default='#afe715', validators=[hex_color])
    accent_bright = models.CharField(max_length=7, default='#c4f23c', validators=[hex_color])
    light_accent = models.CharField(max_length=7, default='#28539a', validators=[hex_color])
    light_accent_bright = models.CharField(max_length=7, default='#4777c5', validators=[hex_color])

    class Meta:
        verbose_name = 'Appearance / ألوان الموقع'

    def __str__(self):
        return 'Appearance'


class ContactMessage(models.Model):
    TYPES = [('api', 'REST API'), ('db', 'Database'), ('job', 'Job / internship'), ('other', 'Other')]
    name = models.CharField(max_length=160)
    email = models.EmailField()
    type = models.CharField(max_length=20, choices=TYPES)
    message = models.TextField()
    received_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-received_at']

    def __str__(self):
        return f'{self.name} — {self.received_at:%Y-%m-%d %H:%M}'
