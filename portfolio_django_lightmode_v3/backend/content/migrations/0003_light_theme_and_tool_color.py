from django.db import migrations, models
import django.core.validators


def migrate_github_default(apps, schema_editor):
    # Only adapt the old seeded white icon; leave custom admin colours intact.
    tools = apps.get_model('content', 'TechnologyTool')
    tools.objects.filter(name='GitHub', color='#FFFFFF').update(color='var(--text-strong)')


class Migration(migrations.Migration):
    dependencies = [('content', '0002_projectimage')]
    operations = [
        migrations.AddField(
            model_name='appearance', name='light_accent',
            field=models.CharField(default='#28539a', max_length=7, validators=[
                django.core.validators.RegexValidator(r'^#[0-9a-fA-F]{6}$', 'Use a six-digit hex colour, e.g. #afe715')
            ]),
        ),
        migrations.AddField(
            model_name='appearance', name='light_accent_bright',
            field=models.CharField(default='#4777c5', max_length=7, validators=[
                django.core.validators.RegexValidator(r'^#[0-9a-fA-F]{6}$', 'Use a six-digit hex colour, e.g. #afe715')
            ]),
        ),
        migrations.AlterField(
            model_name='technologytool', name='color',
            field=models.CharField(default='#FFFFFF', max_length=40,
                help_text='Choose a #RRGGBB colour or var(--text-strong) for an icon that adapts to both themes',
                validators=[django.core.validators.RegexValidator(r'^(#[0-9a-fA-F]{6}|var\(--text-strong\))$', 'Use #RRGGBB or var(--text-strong) for theme-aware icon colour')]),
        ),
        migrations.RunPython(migrate_github_default, migrations.RunPython.noop),
    ]
