from django.contrib import admin

from .pitcher_db import Pitcher, PitchingStats

@admin.register(Pitcher)
class PitcherAdmin(admin.ModelAdmin):
    list_filter = ["name", "position", "team"]
    list_display = ["id", "name", "position", "team"]
    search_fields = ["name", "position", "team"]

@admin.register(PitchingStats)
class PitchingStatsAdmin(admin.ModelAdmin):
    list_filter = ["player_id", "pitch_type"]
    list_display = ["player_id", "pitch_type"]
    search_fields = ["player_id", "pitch_type"]