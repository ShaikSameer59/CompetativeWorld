# CompetitiveWorld Security Specification

## Data Invariants
1. A user profile must match the authenticated user's UID.
2. Progress tracking and mock test results must always belong to the creator (userId check).
3. IDs must be sanitized (isValidId).
4. Timestamps for creation must match server time.

## The Dirty Dozen Payloads (Rejection Targets)
1. Creating a user profile for someone else (`uid` vs `auth.uid`).
2. Injecting a massive string into a `displayName`.
3. Updating the `uid` of an existing user document.
4. Creating a progress record for another user.
5. Setting a score higher than 100 in a quiz (though not strictly enforced in rules yet, validation helps).
6. Deleting another user's bookmarks.
7. Injecting special characters or nested paths into `progressId`.
8. Updating `userId` in a mock test result.
9. Skipping `createdAt` server timestamp validation.
10. Anonymous user trying to write data.
11. Reading PII (email) of another user.
12. Listing all results without filtering by `userId`.

## Test Runner (Logic Overview)
The `DRAFT_firestore.rules` enforces these via `isValidEntity` helpers and `isOwner` checks. Every write operation is wrapped in a validation helper and an identity check. `hasOnly` is used for updates to prevent shadow fields.
