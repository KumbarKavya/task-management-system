from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import Task, TaskDependency

@receiver(post_save, sender=Task)
def update_dependent_tasks(sender, instance, **kwargs):
    # Change "Completed" to "completed" to match your screen
    if instance.status == 'completed': 
        dependents = TaskDependency.objects.filter(depends_on=instance)
        for dep in dependents:
            target_task = dep.task
            all_reqs = TaskDependency.objects.filter(task=target_task)
            if all(r.depends_on.status == 'completed' for r in all_reqs):
                target_task.status = 'Ready'
                target_task.save()