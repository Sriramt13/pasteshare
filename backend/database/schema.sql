CREATE TABLE IF NOT EXISTS pastes (
    id VARCHAR(21) PRIMARY KEY,

    content TEXT NOT NULL
        CHECK (CHAR_LENGTH(TRIM(content)) > 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    expires_at TIMESTAMPTZ DEFAULT NULL,

    max_views INTEGER DEFAULT NULL
        CHECK (max_views > 0),

    view_count INTEGER NOT NULL DEFAULT 0
        CHECK (view_count >= 0),

    CHECK (
        max_views IS NULL OR view_count <= max_views
    )
);