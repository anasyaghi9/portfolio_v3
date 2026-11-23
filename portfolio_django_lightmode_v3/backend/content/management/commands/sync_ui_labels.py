"""Add only new UI labels introduced by updated React releases.

Never overwrites an editor's current translations; safe to run after each update.
"""
import json
from pathlib import Path
from django.core.management.base import BaseCommand
from content.models import InterfaceLabel

SEED = Path(__file__).resolve().parents[2] / 'fixtures' / 'portfolio_seed.json'


def labels(node, path=''):
    for key, value in node.items():
        dotted = f'{path}.{key}' if path else key
        if isinstance(value, dict) and 'en' in value and 'ar' in value:
            yield dotted, value
        elif isinstance(value, dict):
            yield from labels(value, dotted)


class Command(BaseCommand):
    help = 'Add missing bilingual UI translations without overwriting admin changes.'

    def handle(self, *args, **options):
        seed = json.loads(SEED.read_text(encoding='utf-8'))['ui']
        existing = set(InterfaceLabel.objects.values_list('key', flat=True))
        missing = [
            InterfaceLabel(key=key, en=value['en'], ar=value['ar'])
            for key, value in labels(seed)
            if key not in existing
        ]
        InterfaceLabel.objects.bulk_create(missing, ignore_conflicts=True)
        self.stdout.write(self.style.SUCCESS(f'Added {len(missing)} missing UI labels (existing translations preserved).'))
