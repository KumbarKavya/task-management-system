from rest_framework import serializers
from .models import Task, TaskDependency

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'

class TaskDependencySerializer(serializers.ModelSerializer):
    class Meta:
        model = TaskDependency
        fields = '__all__'

    def validate(self, data):
        task = data['task']
        depends_on = data['depends_on']

        # 1. Quick check: A task cannot depend on itself
        if task == depends_on:
            raise serializers.ValidationError("A task cannot depend on itself.")

        # 2. DFS Algorithm to detect circular dependency
        if self.has_circular_dependency(depends_on, task):
            raise serializers.ValidationError("Circular dependency detected!")

        return data

    def has_circular_dependency(self, current_task, target_task):
        # Find everything the current_task depends on
        dependencies = TaskDependency.objects.filter(task=current_task)
        
        for dep in dependencies:
            if dep.depends_on == target_task:
                return True # Found a loop!
            if self.has_circular_dependency(dep.depends_on, target_task):
                return True
        return False