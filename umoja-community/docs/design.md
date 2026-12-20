# Umoja Community – System Design

## 1. User Stories

1. As a Member, I want to view all communities so that I can discover available communities.
2. As a Member, I want to search communities by name so that I can find communities that interest me.
3. As a Member, I want to view a specific community so that I can learn more about it.
4. As a Member, I want to create a community so that people with similar interests can connect.
5. As an Admin, I want to view all registered communities so that I can monitor community activity.
6. As an Admin, I want to identify communities using their unique IDs so that I can manage community records.

## 2. Roles

### Admin
- Views all registered communities.
- Searches and retrieves community records.
- Monitors community information.

### Member
- Views available communities.
- Searches for communities by name.
- Creates new communities.
- Retrieves individual community details.

## 3. Entities

### 1. Community
- id: Unique identifier.
- name: Name of the community.
- description: Description of the community.
- type: Category of the community.
- createdAt: Date and time the community was created.

### 2. User
- id: Unique identifier.
- name: User's name.
- email: User's email address.
- role: User's role.

### 3. Membership
- id: Unique identifier.
- userId: ID of the user.
- communityId: ID of the community.
- joinedAt: Date the user joined.

### 4. Post
- id: Unique identifier.
- userId: ID of the author.
- communityId: ID of the community.
- content: Post content.
- createdAt: Date the post was created.

### 5. Comment
- id: Unique identifier.
- userId: ID of the author.
- postId: ID of the post.
- content: Comment content.
- createdAt: Date the comment was created.

Note: Community is the entity implemented in this assignment. The other entities represent the proposed wider system architecture.

## 4. API

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Retrieve all communities. |
| GET | /api/communities?search=name | Search communities by name. |
| GET | /api/communities/:id | Retrieve a community by ID. Returns 404 if not found. |
| POST | /api/communities | Create a new community. |
