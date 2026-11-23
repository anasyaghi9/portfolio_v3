"""Import only the *provided* source frontend content (no fabricated data)."""
import json
from pathlib import Path
from django.core.management.base import BaseCommand
from django.db import transaction
from django.core.files import File
from content import models as m

SEED = Path(__file__).resolve().parents[2] / 'fixtures' / 'portfolio_seed.json'


def trans(prefix, key, data):
    value = data.get(key) or {}
    return {f'{prefix}_en': value.get('en', ''), f'{prefix}_ar': value.get('ar', '')}


def create_rows(model, rows, callback):
    for position, row in enumerate(rows):
        model.objects.create(position=position, **callback(row))


class Command(BaseCommand):
    help = 'Seed the original bilingual portfolio data. Refuses to overwrite existing content.'

    @transaction.atomic
    def handle(self, *args, **options):
        if m.SiteProfile.objects.exists():
            self.stdout.write(self.style.WARNING('Content already exists; skipped to protect admin edits.'))
            return
        data = json.loads(SEED.read_text(encoding='utf-8'))
        p = data['profile']
        profile = m.SiteProfile.objects.create(
            **trans('first_name','firstName',p), **trans('last_name','lastName',p),
            **trans('full_name','fullName',p), **trans('title','title',p),
            **trans('hero_subtitle','heroSubtitle',p), **trans('hero_intro','heroIntro',p),
            **trans('hero_status','heroStatus',p), **trans('location','location',p),
            logo=p['logo'], resume_url=p['resumeUrl'], photo_fallback_url='',
        )
        original_photo = SEED.parent / 'media' / 'anas.webp'
        if original_photo.is_file():
            with original_photo.open('rb') as source:
                profile.photo.save('anas.webp', File(source), save=True)
        links = data['links']
        m.SocialLinks.objects.create(
            email=links['email'], whatsapp_display=links['whatsappDisplay'],
            whatsapp_digits=links['whatsappDigits'], linkedin=links['linkedin'],
            github=links['github'], codeforces=links['codeforces'],
        )
        a = data['about']
        m.AboutContent.objects.create(**trans('heading','heading',a), **trans('text','text',a))
        create_rows(m.AboutStat, a['stats'], lambda x: dict(
            icon=x['icon'], value=x['value'], suffix=x['suffix'], **trans('label','label',x)
        ))
        create_rows(m.Service, data['services'], lambda x: dict(
            icon=x['icon'], **trans('title','title',x), **trans('text','text',x)
        ))
        create_rows(m.SkillGroup, data['skillGroups'], lambda x: dict(
            **trans('title','title',x), items=x['items']
        ))
        def project(x):
            return dict(
                slug=x['slug'], status=x['status'], featured=x['featured'], thumb=x['thumb'],
                **trans('title','title',x), **trans('short','short',x),
                **trans('overview','overview',x), **trans('features','features',x),
                **trans('challenge','challenge',x), **trans('note','note',x),
                stack=x['stack'], tags=x['tags'], github=x['github'], demo=x['demo'],
            )
        create_rows(m.Project, data['projects'], project)
        create_rows(m.Experience, data['experience'], lambda x: dict(
            icon=x['icon'], **trans('period','period',x), **trans('role','role',x),
            **trans('org','org',x), **trans('text','text',x)
        ))
        create_rows(m.Education, data['education'], lambda x: dict(
            **trans('degree','degree',x), **trans('school','school',x), **trans('period','period',x)
        ))
        create_rows(m.Certification, data['certifications'], lambda x: dict(
            issuer=x['issuer'], platform=x['platform'], date=x['date'], url=x['url'],
            **trans('title','title',x)
        ))
        m.TestimonialSettings.objects.create(is_placeholder=data['testimonials']['isPlaceholder'])
        create_rows(m.Testimonial, data['testimonials']['items'], lambda x: dict(
            **trans('name','name',x), **trans('role','role',x), **trans('quote','quote',x)
        ))
        create_rows(m.TechnologyTool, data['tools'], lambda x: dict(
            name=x['name'], icon=x['icon'], color=x['color']
        ))
        m.HeroCode.objects.create(filename=data['heroCode']['filename'], lines=data['heroCode']['lines'])
        def walk(node, prefix=''):
            for key, value in node.items():
                path = f'{prefix}.{key}' if prefix else key
                if 'en' in value and 'ar' in value:
                    m.InterfaceLabel.objects.create(key=path, en=value['en'], ar=value['ar'])
                else:
                    walk(value, path)
        walk(data['ui'])
        m.SectionVisibility.objects.create()
        m.Appearance.objects.create()
        self.stdout.write(self.style.SUCCESS('Original portfolio imported successfully.'))
