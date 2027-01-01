# Release test log · r18

The local test double records calls in order. Both runs requested version B.

| Run | Calls | Result |
| --- | --- | --- |
| 1 | current → A, activate B, current → A, current → B, publish B | Published |
| 2 | current → A, activate B, current → C | Deployment changed |

No production access. These were the only runs.
