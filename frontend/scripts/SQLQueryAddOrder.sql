use SmartWarehouseDB;
INSERT INTO Orders
(
    order_code,
    type,
    status,
    created_at
)
VALUES
(
    'ORD-20260629-001',
    'SALE',
    'COMPLETED',
    GETDATE()
);