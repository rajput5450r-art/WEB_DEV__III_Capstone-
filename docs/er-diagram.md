# ER Diagram

```mermaid
erDiagram
    USER ||--o{ PROPERTY : owns
    USER ||--o{ ENQUIRY : sends
    USER ||--o{ ENQUIRY : receives
    USER ||--o{ SAVEDPROPERTY : saves
    PROPERTY ||--o{ ENQUIRY : gets
    PROPERTY ||--o{ SAVEDPROPERTY : "is saved in"

    USER {
        ObjectId _id
        string name
        string email
        string password
        string role
        string refreshToken
    }

    PROPERTY {
        ObjectId _id
        string title
        string description
        string location
        string type
        number rent
        number bedrooms
        array amenities
        string image
        boolean available
        string status
        ObjectId owner
    }

    ENQUIRY {
        ObjectId _id
        ObjectId property
        ObjectId tenant
        ObjectId owner
        string type
        string message
        date visitDate
        string status
        string reply
    }

    SAVEDPROPERTY {
        ObjectId _id
        ObjectId tenant
        ObjectId property
    }
```

To get an image for submission, paste the code block (without the backticks) into https://mermaid.live and export it as PNG.
