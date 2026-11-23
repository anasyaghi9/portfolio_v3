"""Public read-only content API and validated, rate-limited contact submissions."""
from django.db.models import QuerySet
from rest_framework import serializers, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView
from .models import (
    AboutContent, AboutStat, Appearance, Certification, ContactMessage, Education,
    Experience, HeroCode, InterfaceLabel, Project, SectionVisibility, Service,
    SiteProfile, SkillGroup, SocialLinks, TechnologyTool, Testimonial,
    TestimonialSettings,
)


def tr(obj, key):
    return {'en': getattr(obj, f'{key}_en'), 'ar': getattr(obj, f'{key}_ar')}


def visible(model):
    return model.objects.filter(published=True)


def optional_pair(obj, key):
    value = tr(obj, key)
    return value if any(value.values()) else None


def deep_labels():
    ui = {}
    for label in InterfaceLabel.objects.all():
        branch = ui
        parts = label.key.split('.')
        for segment in parts[:-1]:
            branch = branch.setdefault(segment, {})
        branch[parts[-1]] = {'en': label.en, 'ar': label.ar}
    return ui


def absolute_media(request, obj, field):
    f = getattr(obj, field, None)
    return request.build_absolute_uri(f.url) if f else ''


class ContentView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        profile = SiteProfile.objects.first()
        if not profile:
            return Response({'detail': 'Content is not initialized. Run seed_portfolio.'}, status=503)
        links = SocialLinks.objects.first()
        about = AboutContent.objects.first()
        hero = HeroCode.objects.first()
        testimonial_config = TestimonialSettings.objects.first()
        visibility = SectionVisibility.objects.first()
        appearance = Appearance.objects.first()
        pdata = {
            'firstName': tr(profile, 'first_name'),
            'lastName': tr(profile, 'last_name'),
            'fullName': tr(profile, 'full_name'),
            'logo': profile.logo,
            'logoImageUrl': absolute_media(request, profile, 'logo_image'),
            'faviconUrl': absolute_media(request, profile, 'favicon'),
            'title': tr(profile, 'title'),
            'heroSubtitle': tr(profile, 'hero_subtitle'),
            'heroIntro': tr(profile, 'hero_intro'),
            'heroStatus': tr(profile, 'hero_status'),
            'location': tr(profile, 'location'),
            'photoUrl': absolute_media(request, profile, 'photo') or profile.photo_fallback_url,
            'resumeUrl': absolute_media(request, profile, 'resume') or profile.resume_url,
        }
        ldata = {} if not links else {
            'email': links.email,
            'whatsappDisplay': links.whatsapp_display,
            'whatsappDigits': links.whatsapp_digits,
            'linkedin': links.linkedin, 'github': links.github, 'codeforces': links.codeforces,
        }
        adata = {'heading': tr(about, 'heading'), 'text': tr(about, 'text')} if about else {
            'heading': {'en': '', 'ar': ''}, 'text': {'en': '', 'ar': ''},
        }
        adata['stats'] = [
            {'icon': x.icon, 'value': x.value, 'suffix': x.suffix, 'label': tr(x, 'label')}
            for x in visible(AboutStat)
        ]
        projects = []
        for x in visible(Project).prefetch_related('gallery'):
            projects.append({
                'slug': x.slug, 'status': x.status, 'featured': x.featured, 'thumb': x.thumb,
                'image': absolute_media(request, x, 'image'),
                'gallery': [
                    {'url': absolute_media(request, photo, 'image'), 'caption': tr(photo, 'caption')}
                    for photo in x.gallery.filter(published=True)
                ],
                'title': tr(x, 'title'), 'short': tr(x, 'short'),
                'overview': tr(x, 'overview'), 'features': tr(x, 'features'),
                'challenge': optional_pair(x, 'challenge'), 'stack': x.stack, 'tags': x.tags,
                'github': x.github, 'demo': x.demo, 'note': optional_pair(x, 'note'),
            })
        result = {
            'profile': pdata, 'links': ldata,
            'heroCode': {'filename': hero.filename, 'lines': hero.lines} if hero else {'filename': '', 'lines': []},
            'about': adata,
            'services': [
                {'icon': x.icon, 'title': tr(x, 'title'), 'text': tr(x, 'text')}
                for x in visible(Service)
            ],
            'skillGroups': [
                {'title': tr(x, 'title'), 'items': x.items}
                for x in visible(SkillGroup)
            ],
            'projects': projects,
            'experience': [
                {'icon': x.icon, 'period': tr(x, 'period'), 'role': tr(x, 'role'),
                 'org': tr(x, 'org'), 'text': tr(x, 'text')}
                for x in visible(Experience)
            ],
            'education': [
                {'degree': tr(x, 'degree'), 'school': tr(x, 'school'), 'period': tr(x, 'period')}
                for x in visible(Education)
            ],
            'certifications': [
                {'issuer': x.issuer, 'platform': x.platform, 'title': tr(x, 'title'),
                 'date': x.date, 'url': x.url}
                for x in visible(Certification)
            ],
            'testimonials': {
                'isPlaceholder': testimonial_config.is_placeholder if testimonial_config else True,
                'items': [
                    {'name': tr(x, 'name'), 'role': tr(x, 'role'), 'quote': tr(x, 'quote')}
                    for x in visible(Testimonial)
                ],
            },
            'tools': [
                {'name': x.name, 'icon': x.icon, 'color': x.color}
                for x in visible(TechnologyTool)
            ],
            'ui': deep_labels(),
            'visibility': {
                key: getattr(visibility, key) if visibility else True
                for key in ('services','skills','projects','experience','education','testimonials','contact')
            },
            'appearance': {
                'accent': appearance.accent if appearance else '#afe715',
                'accentBright': appearance.accent_bright if appearance else '#c4f23c',
                'lightAccent': appearance.light_accent if appearance else '#28539a',
                'lightAccentBright': appearance.light_accent_bright if appearance else '#4777c5',
            },
        }
        response = Response(result)
        response['Cache-Control'] = 'no-store'
        return response


class ContactInput(serializers.Serializer):
    name = serializers.CharField(max_length=160, trim_whitespace=True)
    email = serializers.EmailField(max_length=254)
    type = serializers.ChoiceField(choices=ContactMessage.TYPES)
    message = serializers.CharField(max_length=5000, min_length=5, trim_whitespace=True)
    website = serializers.CharField(required=False, allow_blank=True, max_length=200)


class ContactView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'contact'

    def post(self, request):
        payload = ContactInput(data=request.data)
        payload.is_valid(raise_exception=True)
        value = payload.validated_data
        if value.get('website'):
            return Response({'detail': 'Message received.'}, status=status.HTTP_201_CREATED)
        ContactMessage.objects.create(
            name=value['name'], email=value['email'], type=value['type'], message=value['message']
        )
        return Response({'detail': 'Message received.'}, status=status.HTTP_201_CREATED)


class HealthView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        return Response({'status': 'ok'})
