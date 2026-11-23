from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    dependencies = [('content', '0001_initial')]
    operations = [
        migrations.CreateModel(
            name='ProjectImage',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('position', models.PositiveIntegerField(default=0, db_index=True, help_text='Smaller numbers appear first')),
                ('published', models.BooleanField(default=True, help_text='Hide this item from the public website when unchecked')),
                ('image', models.ImageField(upload_to='project-gallery/')),
                ('caption_en', models.CharField(max_length=240, blank=True)),
                ('caption_ar', models.CharField(max_length=240, blank=True)),
                ('project', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name='gallery', to='content.project')),
            ],
            options={'ordering': ['position', 'pk']},
        ),
    ]
