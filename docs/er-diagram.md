# Entity-Relationship Diagram

```mermaid
erDiagram
    USER ||--o| MERCHANT : "has profile (if role=merchant)"
    USER ||--o{ ORDER : "places (as customer)"
    USER ||--o{ REVIEW : "writes (as customer)"

    MERCHANT ||--o{ SERVICE : "lists"
    MERCHANT ||--o{ ORDER : "receives"
    MERCHANT ||--o{ REVIEW : "is reviewed on"

    SERVICE ||--o{ ORDER : "is booked in"
    SERVICE ||--o{ REVIEW : "receives"

    ORDER ||--o| PAYMENT : "is paid via"
    ORDER ||--o| REVIEW : "can be reviewed once"

    CATEGORY ||--o{ SERVICE : "categorizes"

    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role "customer | merchant | admin"
        object profileImage
        string phone
        object address
        boolean isEmailVerified
        boolean isActive
        date createdAt
    }

    MERCHANT {
        ObjectId _id PK
        ObjectId userId FK
        string businessName
        string description
        string category
        string address
        string city
        string state
        array images
        number rating
        number numReviews
        boolean availability
        boolean isApproved
    }

    SERVICE {
        ObjectId _id PK
        ObjectId merchantId FK
        string title
        string description
        number price
        number duration
        array images
        string category
        boolean isAvailable
        number rating
        number numReviews
    }

    ORDER {
        ObjectId _id PK
        ObjectId customerId FK
        ObjectId merchantId FK
        ObjectId serviceId FK
        ObjectId paymentId FK
        string status "pending|confirmed|in-progress|completed|cancelled"
        date bookingDate
        number amount
        string address
        string notes
    }

    REVIEW {
        ObjectId _id PK
        ObjectId customerId FK
        ObjectId merchantId FK
        ObjectId serviceId FK
        ObjectId orderId FK
        number rating "1-5"
        string comment
        boolean isFlagged
    }

    PAYMENT {
        ObjectId _id PK
        ObjectId orderId FK
        string stripeSessionId
        string stripePaymentIntentId
        string status "pending|paid|failed|refunded"
        number amount
        string currency
    }

    CATEGORY {
        ObjectId _id PK
        string name UK
        string slug UK
        string icon
        boolean isActive
    }
```

## Notes
- `USER.role` determines whether a `MERCHANT` profile exists (one-to-one, optional).
- `ORDER` is the central transactional entity, linking a customer, merchant, service, and
  (once paid) a payment record.
- `REVIEW` is constrained to one per `(customerId, orderId)` pair at the database level
  (compound unique index), and only allowed once an order's status is `completed`.
- `Service.rating` / `Merchant.rating` are denormalized averages, recalculated whenever a
  review is created (see `reviewController.recalculateRatings`).
