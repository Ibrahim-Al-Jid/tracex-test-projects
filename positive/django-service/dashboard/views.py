from django.http import JsonResponse


def health(request):
    return JsonResponse({"ok": True})


def summary(request):
    return JsonResponse({"open_tickets": 4, "deploys_today": 1})
