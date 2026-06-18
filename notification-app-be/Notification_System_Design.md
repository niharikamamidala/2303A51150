# Stage 1

## Priority Inbox

The system displays the Top 10 unread notifications based on priority.

### Priority Rules

Priority is determined using:

1. Notification Type Weight
2. Recency

Weights:

| Type | Weight |
|--------|--------|
| Placement | 3 |
| Result | 2 |
| Event | 1 |

Priority Score:

score = (weight × large_constant) + timestamp

This ensures Placement notifications rank above Result notifications and Result notifications rank above Event notifications.

Within the same category, newer notifications receive higher priority.

## Top 10 Selection

1. Fetch notifications from API.
2. Calculate priority score.
3. Sort notifications in descending order.
4. Select first 10 notifications.

## Efficient Maintenance

For continuous incoming notifications:

A Min Heap of size 10 is maintained.

Algorithm:

1. Insert notification if heap size < 10.
2. Compare incoming notification score with root.
3. Replace root if incoming score is higher.

Complexity:

- Time: O(N log 10)
- Space: O(10)

## Advantages

- Efficient for real-time systems.
- Constant memory usage.
- Scales to large notification streams.