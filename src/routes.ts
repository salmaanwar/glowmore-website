// Route -> Figma screen (src/screens/<file>.json). One entry per Desktop screen in the Glowmore Website file.
export const ROUTES: Record<string, { file: string; title: string }> = {
  "/": { file: "home", title: "Home" }, // 7:70
  "/skincare": { file: "skincare", title: "Skincare" }, // 30:8464
  "/makeup": { file: "cat-makeup", title: "Makeup" }, // 221:179533 (section Category pages)
  "/hair": { file: "cat-hair", title: "Hair" }, // 221:179588
  "/body": { file: "cat-body", title: "Body & Wellbeing" }, // 221:179643
  "/fragrance": { file: "cat-fragrance", title: "Fragrance" }, // 221:179698
  "/serums": { file: "serums", title: "Serums & ampoules" }, // 30:9737
  "/serums/no-results": { file: "serums-empty", title: "No results" }, // 30:12399
  "/serums/quick-view": { file: "serums-quickview", title: "Quick view" }, // 183:185431
  "/product": { file: "product", title: "Dark Spot Correcting Glow Serum" }, // 33:58603
  "/product/shades": { file: "product-shades", title: "Lip Oil" }, // 33:64228
  "/product/sold-out": { file: "product-soldout", title: "Sold out" }, // 33:65456
  "/product/reviews": { file: "reviews", title: "Reviews" }, // 33:65987
  "/product/sticky-bar": { file: "product-sticky", title: "Dark Spot Correcting Glow Serum" }, // 183:187553
  "/product/notify-me": { file: "product-notify", title: "Notify me" }, // 183:189254
  "/product/bundle": { file: "product-bundle", title: "Bundle" }, // 207:291071
  "/bag/added": { file: "minicart", title: "Added to bag" }, // 33:69037
  "/bag/empty": { file: "cart-empty", title: "Your bag" }, // 38:20863
  "/bag": { file: "cart", title: "Your bag" }, // 38:23518
  "/bag/sticker": { file: "cart-won", title: "Your bag" }, // 39:26112
  "/bag/gift-wrap": { file: "giftwrap", title: "Gift wrap" }, // 39:29884
  "/checkout": { file: "checkout-details", title: "Checkout" }, // 42:44033
  "/order/confirmed": { file: "order-confirmed", title: "Order confirmed" }, // 42:45688
  "/checkout/payment": { file: "checkout-payment", title: "Payment" }, // 42:53481
  "/checkout/payment-failed": { file: "payment-failed", title: "Payment failed" }, // 42:53991
  "/checkout/signed-in": { file: "checkout-signedin", title: "Checkout" }, // 183:181988
  "/checkout/elite": { file: "checkout-elite", title: "Checkout" }, // 183:182550
  "/track": { file: "track", title: "Track my order" }, // 42:64129
  "/track/on-the-way": { file: "status-ontheway", title: "Order status" }, // 42:65164
  "/track/delivered": { file: "status-delivered", title: "Order status" }, // 42:65773
  "/account/orders": { file: "account-orders", title: "Orders" }, // 50:43475
  "/account/profile": { file: "account-profile", title: "Profile" }, // 50:43737
  "/sign-in": { file: "signin", title: "Sign in" }, // 53:41201
  "/sign-in/code": { file: "signin-code", title: "Enter code" }, // 53:49135
  "/account": { file: "account-overview", title: "My account" }, // 114:49116
  "/account/glow-club": { file: "account-glowclub", title: "Glow Club" }, // 115:49447
  "/account/orders/detail": { file: "order-detail", title: "Order detail" }, // 115:49902
  "/account/wishlist": { file: "wishlist", title: "Wishlist" }, // 115:50346
  "/account/wishlist/empty": { file: "wishlist-empty", title: "Wishlist" }, // 115:50840
  "/account/addresses": { file: "addresses", title: "Addresses" }, // 115:51309
  "/account/beauty-profile": { file: "beauty-profile", title: "Beauty profile" }, // 115:51593
  "/account/gift-cards": { file: "giftcards-credit", title: "Gift cards & credit" }, // 176:211927
  "/account/gift-cards/empty": { file: "giftcards-credit-empty", title: "Gift cards & credit" }, // 176:212277
  "/account/reviews": { file: "myreviews-todo", title: "My reviews" }, // 176:150335
  "/account/reviews/published": { file: "myreviews-published", title: "My reviews" }, // 176:150682
  "/account/reviews/empty": { file: "myreviews-empty", title: "My reviews" }, // 176:151126
  "/account/orders/empty": { file: "account-orders-empty", title: "Orders" }, // 183:178384
  "/account/addresses/edit": { file: "addresses-edit", title: "Edit address" }, // 183:179575
  "/account/orders/reordered": { file: "order-reordered", title: "Order detail" }, // 183:181143
  "/account/elite/renewal": { file: "elite-renewal", title: "Elite renewal" }, // 176:154965
  "/account/elite/change-plan": { file: "elite-changeplan", title: "Change plan" }, // 176:155189
  "/account/elite/plan-changed": { file: "elite-planchanged", title: "Plan changed" }, // 176:155536
  "/account/elite/cancel": { file: "elite-beforeyougo", title: "Before you go" }, // 176:156010
  "/account/elite/cancel/why": { file: "elite-whyleaving", title: "Why are you leaving" }, // 176:156314
  "/account/elite/cancel/done": { file: "elite-ending", title: "Membership ending" }, // 176:156627
  "/account/refer": { file: "referral", title: "Refer a friend" }, // 176:192310
  "/account/refer/reward": { file: "referral-reward", title: "Reward earned" }, // 176:193028
  "/gift-quiz": { file: "quiz-0", title: "Gift quiz" }, // 103:50988
  "/gift-quiz/1": { file: "quiz-1", title: "Gift quiz" }, // 103:58771
  "/gift-quiz/2": { file: "quiz-2", title: "Gift quiz" }, // 103:59068
  "/gift-quiz/3": { file: "quiz-3", title: "Gift quiz" }, // 103:59358
  "/gift-quiz/4": { file: "quiz-4", title: "Gift quiz" }, // 103:59647
  "/gift-quiz/5": { file: "quiz-5", title: "Gift quiz" }, // 103:59983
  "/gift-quiz/6": { file: "quiz-6", title: "Gift quiz" }, // 103:60374
  "/gift-quiz/6/goods": { file: "quiz-6b", title: "Gift quiz" }, // 205:279262
  "/gift-quiz/matching": { file: "quiz-7", title: "Gift quiz" }, // 111:65132
  "/gift-quiz/result": { file: "quiz-8", title: "Your gift picks" }, // 103:53054
  "/search": { file: "search-results", title: "Search results" }, // 121:40926
  "/search/no-results": { file: "search-empty", title: "No results" }, // 121:40969
  "/search/open": { file: "search-open", title: "Search" }, // 121:50867
  "/search/typing": { file: "search-typing", title: "Search" }, // 121:51648
  "/glow-club": { file: "glowclub", title: "Glow Club" }, // 121:88211
  "/elite": { file: "elite", title: "GlowMore Elite" }, // 121:89720
  "/elite/plan": { file: "elite-plan", title: "Choose plan" }, // 121:90897
  "/elite/payment": { file: "elite-payment", title: "Elite payment" }, // 121:91401
  "/elite/welcome": { file: "elite-welcome", title: "Welcome to Elite" }, // 121:91947
  "/account/elite": { file: "account-elite", title: "My Elite" }, // 121:93101
  "/elite/sign-in": { file: "elite-signin", title: "Sign in" }, // 183:192167
  "/brands": { file: "brands", title: "Brands A-Z" }, // 121:97405
  "/brands/made-in-egypt": { file: "brands-egypt", title: "Made in Egypt" }, // 121:101266
  "/brands/cosrx": { file: "brand-cosrx", title: "COSRX" }, // 121:101791
  "/shop-by/concern": { file: "shopby-concern", title: "Shop by concern" }, // 121:109137
  "/shop-by/skin-type": { file: "shopby-skintype", title: "Shop by skin type" }, // 121:110002
  "/shop-by/budget": { file: "shopby-budget", title: "Shop by budget" }, // 121:111136
  "/shop-by/concern/results": { file: "results-concern", title: "Results" }, // 151:112292
  "/shop-by/skin-type/results": { file: "results-skintype", title: "Results" }, // 151:114873
  "/shop-by/budget/results": { file: "results-budget", title: "Results" }, // 151:117385
  "/offers": { file: "offers", title: "All offers" }, // 122:87190
  "/offers/white-friday": { file: "white-friday", title: "White Friday" }, // 122:87233
  "/gifts": { file: "gifts", title: "Gifts" }, // 124:51939
  "/gifts/gift-card": { file: "giftcard-buy", title: "Buy a gift card" }, // 124:74897
  "/gifts/balance": { file: "giftcard-balance", title: "Gift card balance" }, // 124:76137
  "/gifts/results": { file: "gift-results", title: "Gifts" }, // 156:140291
  "/gifts/balance/result": { file: "giftcard-balance-result", title: "Gift card balance" }, // 156:144049
  "/gifts/balance/how-to-use": { file: "giftcard-howto", title: "How to use" }, // 156:145515
  "/help": { file: "help", title: "Help centre" }, // 124:77053
  "/help/contact": { file: "contact", title: "Contact us" }, // 124:78125
  "/about": { file: "about", title: "About Glowmore" }, // 124:79923
  "/help/returns": { file: "returns", title: "Returns & refunds" }, // 124:80824
  "/help/delivery": { file: "delivery", title: "Delivery" }, // 176:162773
  "/help/warranty": { file: "warranty", title: "Warranty policy" }, // 176:163317
  "/help/payment-methods": { file: "payment-methods", title: "Payment methods" }, // 176:163832
  "/help/privacy": { file: "privacy", title: "Privacy policy" }, // 176:164419
  "/help/terms": { file: "terms", title: "Terms & conditions" }, // 176:164960
  "/help/gift-cards": { file: "help-giftcards", title: "Gift cards help" }, // 176:167165
  "/help/glow-club": { file: "help-glowclub", title: "Glow Club & Elite help" }, // 176:167633
  "/help/account": { file: "help-account", title: "My account help" }, // 176:168101
  "/journal": { file: "journal", title: "The Glow Journal" }, // 124:82788
  "/journal/article": { file: "article", title: "Article" }, // 124:84760
  "/404": { file: "notfound", title: "Page not found" }, // 124:86866
  "/maintenance": { file: "maintenance", title: "Maintenance" }, // 124:87964
  "/cookies": { file: "cookie-banner", title: "Cookies" }, // 124:88643
  "/newsletter": { file: "newsletter-popup", title: "Newsletter" }, // 124:91364
  "/exit": { file: "exit-popup", title: "Before you go" }, // 124:94117
  "/cookies/settings": { file: "cookie-settings", title: "Cookie settings" }, // 183:170715
  "/loading/home": { file: "loading-home", title: "Loading" }, // 162:144589
  "/loading/collection": { file: "loading-collection", title: "Loading" }, // 162:145889
  "/loading/product": { file: "loading-product", title: "Loading" }, // 162:148213
  "/loading/search": { file: "loading-search", title: "Loading" }, // 162:149189
  "/chat": { file: "chat-collapsed", title: "Chat" }, // 162:151613
  "/chat/open": { file: "chat-open", title: "Chat" }, // 162:151700
  "/chat/conversation": { file: "chat-conversation", title: "Chat" }, // 162:151787
  "/chat/not-helpful": { file: "chat-nothelpful", title: "Chat" }, // 212:350624
  "/chat/whatsapp": { file: "chat-whatsapp", title: "Chat" }, // 212:351383
  "/sparkle": { file: "sparkle-0", title: "Sparkle" }, // 172:84738
  "/sparkle/1": { file: "sparkle-1", title: "Sparkle" }, // 172:84781
  "/sparkle/2": { file: "sparkle-2", title: "Sparkle" }, // 172:84824
  "/sparkle/caught": { file: "sparkle-caught", title: "Sparkle" }, // 172:84867
  "/sparkle/after": { file: "sparkle-after", title: "Sparkle" }, // 172:84910
  "/product/write-review": { file: "review-write", title: "Write a review" }, // 175:136604
  "/product/write-review/errors": { file: "review-errors", title: "Write a review" }, // 175:137205
  "/product/write-review/sent": { file: "review-sent", title: "Review sent" }, // 175:137464
  "/refer/friend": { file: "referral-friend", title: "Your friend's bag" }, // 176:280522
  "/elite/offers": { file: "elite-offers", title: "Elite offers" }, // 176:275984
  "/elite/offers/guest": { file: "elite-offers-guest", title: "Elite offers" }, // 176:277169
  "/sign-in/required": { file: "signin-required", title: "Sign in required" }, // 183:174353
  "/secret/help": { file: "secret-1", title: "Secret" }, // 212:356424
  "/secret/search": { file: "secret-2", title: "Secret" }, // 212:356460
  "/secret/offers": { file: "secret-3", title: "Secret offers" }, // 212:356475
};

// Top navigation item -> mega menu screen.
export const MEGA: Record<string, string> = {
  'Offers': 'mega-offers', 'Skincare': 'mega-skincare', 'Makeup': 'mega-makeup', 'Hair': 'mega-hair', 'Fragrance': 'mega-fragrance',
  'Body & Wellbeing': 'mega-body', 'K-Beauty': 'mega-kbeauty', 'New & Trending': 'mega-new', 'Brands': 'mega-brands', 'Gifts & Sets': 'mega-gifts', 'Shop by': 'mega-shopby',
};
