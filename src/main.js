// Initialize Pendo with an anonymous visitor on app entry.
// Empty visitor.id lets the SDK resolve the previous visitor from
// cookies/localStorage if available, otherwise falls back to a new anonymous visitor.
pendo.initialize({
  visitor: {
    id: ''
  }
});
