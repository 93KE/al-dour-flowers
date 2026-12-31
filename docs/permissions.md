# Roles and permissions

- SUPER_ADMIN: staff lifecycle, all product/price/order/message/report/settings operations.
- PRODUCT_MANAGER: product catalog and product prices.
- SUPPORT_AGENT: read/reply to customer conversations.
- ORDER_MANAGER: read/update order workflow.
- REPORT_VIEWER: read reports only.
- SELLER: manage own submitted products and seller orders (approval workflow to be implemented).
- CUSTOMER: own orders and own support conversations.

Admin accounts must be provisioned by a SUPER_ADMIN only. Every API route must enforce permission checks server-side; hiding a menu item is not authorization.
