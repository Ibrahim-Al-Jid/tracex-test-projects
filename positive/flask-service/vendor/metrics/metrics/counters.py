"""A tiny in-process counter table."""
from collections import Counter


class CounterTable:
    def __init__(self):
        self._counts = Counter()

    def increment(self, name, amount=1):
        self._counts[str(name)] += amount

    def snapshot(self):
        return dict(self._counts)


counter = CounterTable()
