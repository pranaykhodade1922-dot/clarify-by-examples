def export_ids(rows, excluded, page, size):
    """Export the entire filtered result regardless of the visible page."""
    hidden = set(excluded)
    return list(dict.fromkeys(row for row in rows if row not in hidden))
