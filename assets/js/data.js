
// Static seed data for Montji demo (persisted to localStorage on first load)
window.MONTJI_SEED = {
  settings: {
    currency: "OMR",
    deliveryBaseKm: 30,
    deliveryBaseCost: 1.5,
    deliveryStepKm: 30,
    deliveryStepCost: 0.5,
    joinFeeBusinessman: 2,
    joinFeeFamily: 2
  },
  ads: [
    {
      id: "ad1",
      title: "Taste of Muscat – Al Qurum",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200&auto=format&fit=crop&q=60",
      link: "https://goo.gl/maps/"
    },
    {
      id: "ad2",
      title: "Muttrah Corniche Eats",
      image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=1200&auto=format&fit=crop&q=60",
      link: "https://goo.gl/maps/"
    }
  ],
  users: [
    { id: "admin1", role: "admin", name: "Montji Admin", email: "admin@montji.demo", password: "admin" },
    { id: "emp1", role: "employee", name: "Sara Employee", email: "sara@montji.demo", password: "sara" },
    { id: "delco1", role: "deliverycompany", name: "FastOman Delivery", email: "fast@montji.demo", password: "fast" },
    { id: "bm1", role: "businessman", name: "Yusuf", email: "yusuf@montji.demo", password: "yusuf", shopName: "Yusuf's Shelf Market", city: "Muscat" },
    { id: "fam1", role: "familybusiness", name: "Al-Hana Family", email: "hana@montji.demo", password: "hana", city: "Seeb", logo: "https://i.pravatar.cc/100?img=15" },
    { id: "cust1", role: "customer", name: "Ahmed", email: "ahmed@montji.demo", password: "ahmed", city: "Barka" }
  ],
  shelves: [
    { id: "sh1", shopOwnerId: "bm1", label: "Shelf A", lengthCm: 120, monthlyCost: 8, rentedByFamilyId: "fam1", status: "approved" },
    { id: "sh2", shopOwnerId: "bm1", label: "Shelf B", lengthCm: 90, monthlyCost: 6, rentedByFamilyId: null, status: "available" }
  ],
  shelfRequests: [
    { id: "sr1", shelfId: null, shopOwnerId: "bm1", familyId: "fam1", requestedLengthCm: 80, requestedMonthlyCost: 5, status: "pending", createdAt: new Date().toISOString() }
  ],
  deliveryCompanies: [
    { id: "delco1", name: "FastOman Delivery", baseKm: 30, baseCost: 1.5, stepKm: 30, stepCost: 0.5 }
  ],
  dishes: [
    {
      id: "d1",
      title: "Shuwa (Omani slow-cooked lamb)",
      foodType: "Omani",
      price: 6.5,
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1200&auto=format&fit=crop&q=60",
      ownerType: "familybusiness",
      ownerId: "fam1",
      availableAtShopOwnerId: "bm1",
      city: "Seeb",
      sizeOptions: ["Small", "Medium", "Large"],
      discounts: { generalPct: 0, bySize: { "Large": 10 }, byQty: [{ qty: 3, pct: 5 }, { qty: 5, pct: 10 }] }
    },
    {
      id: "d2",
      title: "Koshari (Egyptian)",
      foodType: "Egyptian",
      price: 3.2,
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200&auto=format&fit=crop&q=60",
      ownerType: "businessman",
      ownerId: "bm1",
      city: "Muscat",
      sizeOptions: ["Single", "Family"],
      discounts: { generalPct: 5, bySize: {}, byQty: [{ qty: 4, pct: 7 }] }
    },
    {
      id: "d3",
      title: "Hummus & Falafel Platter",
      foodType: "Levantine",
      price: 2.8,
      image: "https://images.unsplash.com/photo-1604908176997-43143928c549?w=1200&auto=format&fit=crop&q=60",
      ownerType: "familybusiness",
      ownerId: "fam1",
      availableAtShopOwnerId: null,
      city: "Seeb",
      sizeOptions: ["Single", "Double"],
      discounts: { generalPct: 0, bySize: {}, byQty: [] }
    }
  ],
  orders: [],
  carts: {},
  reviews: [],
  sessions: { currentUserId: null }
};
