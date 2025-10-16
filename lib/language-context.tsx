"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "en" | "mm"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translation dictionary
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    welcome_back: "Welcome back,",
    john_doe: "John Doe",

    // Navigation
    home: "Home",
    policies: "Policies",
    payments: "Payments",
    profile: "Profile",

    // Policy Overview
    my_policies: "My Policies",
    active_policies: "Active Policies",
    total_coverage: "Total Coverage",
    view_all: "View All",

    // Quick Actions
    quick_actions: "Quick Actions",
    pay_premium: "Pay Premium",
    file_claim: "File Claim",
    view_documents: "View Documents",
    contact_support: "Contact Support",

    // Recent Activity
    recent_activity: "Recent Activity",
    premium_paid: "Premium Paid",
    claim_approved: "Claim Approved",
    policy_renewed: "Policy Renewed",
    document_uploaded: "Document Uploaded",

    // Products
    learn_more: "Learn More",
    get_quote: "Get Quote",
    term_life: "Term Life Insurance",
    whole_life: "Whole Life Insurance",
    health_plus: "Health Plus",
    family_protect: "Family Protection",
    child_education: "Child Education Plan",
    retirement: "Retirement Plan",

    // Payments
    payment_method: "Payment Method",
    payment_history: "Payment History",
    add_payment_method: "Add Payment Method",
    pay_now: "Pay Now",
    edit: "Edit",

    // Profile
    personal_info: "Personal Information",
    settings: "Settings",
    edit_profile: "Edit Profile",
    notifications: "Notifications",
    security_privacy: "Security & Privacy",
    documents: "Documents",
    help_support: "Help & Support",
    logout: "Logout",

    // Claims
    my_claims: "My Claims",
    new_claim: "New Claim",
    claim_status: "Claim Status",
    claim_history: "Claim History",

    // Common
    submit: "Submit",
    cancel: "Cancel",
    save: "Save",
    next: "Next",
    previous: "Previous",
    close: "Close",
    search: "Search",
    filter: "Filter",
    status: "Status",
    amount: "Amount",
    date: "Date",
    details: "Details",
    view_details: "View Details",

    // Payment Flow Translations
    managePaymentsBilling: "Manage your payments and billing",
    nextPaymentDue: "Next Payment Due",
    amountDue: "Amount Due",
    selectPaymentMethod: "Select Payment Method",
    securePayment: "Secure Payment",
    amountToPay: "Amount to Pay",
    dueDate: "Due Date",
    instantConfirmation: "Instant Confirmation",
    mobileBanking: "Mobile Banking",
    paymentSummary: "Payment Summary",
    premiumAmount: "Premium Amount",
    processingFee: "Processing Fee",
    totalAmount: "Total Amount",
    proceedToPayment: "Proceed to Payment",
    byProceeding: "By proceeding, you agree to our",
    termsAndConditions: "Terms and Conditions",
    scanQRCode: "Scan QR Code",
    openApp: "Open",
    andScanQR: "app and scan this QR code to complete payment",
    waitingForPayment: "Waiting for payment confirmation...",
    cancelPayment: "Cancel Payment",
    paymentSuccessful: "Payment Successful!",
    premiumPaymentProcessed: "Your premium payment has been processed successfully",
    amountPaid: "Amount Paid",
    transactionID: "Transaction ID",
    dateTime: "Date & Time",
    backToPayments: "Back to Payments",
    downloadReceipt: "Download Receipt",
  },
  mm: {
    // Header
    welcome_back: "ပြန်လည်ကြိုဆိုပါတယ်",
    john_doe: "ဂျွန်ဒို",

    // Navigation
    home: "ပင်မစာမျက်နှာ",
    policies: "အာမခံပေါ်လစီများ",
    payments: "ငွေပေးချေမှုများ",
    profile: "ကိုယ်ရေးအချက်အလက်",

    // Policy Overview
    my_policies: "ကျွန်ုပ်၏ အာမခံပေါ်လစီများ",
    active_policies: "လက်ရှိအသုံးပြုနေသော ပေါ်လစီများ",
    total_coverage: "စုစုပေါင်း အာမခံကာမှု",
    view_all: "အားလုံးကြည့်ရန်",

    // Quick Actions
    quick_actions: "အမြန်လုပ်ဆောင်ချက်များ",
    pay_premium: "ပရီမီယံပေးချေရန်",
    file_claim: "တောင်းဆိုမှုတင်သွင်းရန်",
    view_documents: "စာရွက်စာတမ်းများကြည့်ရန်",
    contact_support: "အကူအညီတောင်းခံရန်",

    // Recent Activity
    recent_activity: "မကြာသေးမီ လုပ်ဆောင်ချက်များ",
    premium_paid: "ပရီမီယံပေးချေပြီး",
    claim_approved: "တောင်းဆိုမှု အတည်ပြုပြီး",
    policy_renewed: "ပေါ်လစီ သက်တမ်းတိုးပြီး",
    document_uploaded: "စာရွက်စာတမ်း တင်သွင်းပြီး",

    // Products
    learn_more: "ပိုမိုလေ့လာရန်",
    get_quote: "စျေးနှုန်းရယူရန်",
    term_life: "သက်တမ်းအာမခံ",
    whole_life: "တစ်သက်တာအာမခံ",
    health_plus: "ကျန်းမာရေးအာမခံ",
    family_protect: "မိသားစုကာကွယ်ရေး",
    child_education: "ကလေးပညာရေးအစီအစဉ်",
    retirement: "အငြိမ်းစားအစီအစဉ်",

    // Payments
    payment_method: "ငွေပေးချေမှုနည်းလမ်း",
    payment_history: "ငွေပေးချေမှုမှတ်တမ်း",
    add_payment_method: "ငွေပေးချေမှုနည်းလမ်းထည့်ရန်",
    pay_now: "ယခုပေးချေရန်",
    edit: "ပြင်ဆင်ရန်",

    // Profile
    personal_info: "ကိုယ်ရေးကိုယ်တာအချက်အလက်",
    settings: "ဆက်တင်များ",
    edit_profile: "ပရိုဖိုင်ပြင်ဆင်ရန်",
    notifications: "အကြောင်းကြားချက်များ",
    security_privacy: "လုံခြုံရေးနှင့် ကိုယ်ရေးကိုယ်တာ",
    documents: "စာရွက်စာတမ်းများ",
    help_support: "အကူအညီနှင့် ပံ့ပိုးမှု",
    logout: "ထွက်ရန်",

    // Claims
    my_claims: "ကျွန်ုပ်၏ တောင်းဆိုမှုများ",
    new_claim: "တောင်းဆိုမှုအသစ်",
    claim_status: "တောင်းဆိုမှုအခြေအနေ",
    claim_history: "တောင်းဆိုမှုမှတ်တမ်း",

    // Common
    submit: "တင်သွင်းရန်",
    cancel: "ပယ်ဖျက်ရန်",
    save: "သိမ်းဆည်းရန်",
    next: "နောက်သို့",
    previous: "ရှေ့သို့",
    close: "ပိုရန်",
    search: "ရှာဖွေရန်",
    filter: "စစ်ထုတ်ရန်",
    status: "အခြေအနေ",
    amount: "ပမာဏ",
    date: "ရက်စွဲ",
    details: "အသေးစိတ်",
    view_details: "အသေးစိတ်ကြည့်ရန်",

    // Payment Flow Translations
    managePaymentsBilling: "သင့်ငွေပေးချေမှုများနှင့် ငွေတောင်းခံလွှာများကို စီမံခန့်ခွဲပါ",
    nextPaymentDue: "နောက်ထပ်ပေးချေရမည့်ရက်",
    amountDue: "ပေးချေရမည့်ပမာဏ",
    selectPaymentMethod: "ငွေပေးချေမှုနည်းလမ်းရွေးချယ်ပါ",
    securePayment: "လုံခြုံသောငွေပေးချေမှု",
    amountToPay: "ပေးချေရမည့်ပမာဏ",
    dueDate: "သတ်မှတ်ရက်",
    instantConfirmation: "ချက်ချင်းအတည်ပြုခြင်း",
    mobileBanking: "မိုဘိုင်းဘဏ်လုပ်ငန်း",
    paymentSummary: "ငွေပေးချေမှုအကျဉ်းချုပ်",
    premiumAmount: "ပရီမီယံပမာဏ",
    processingFee: "လုပ်ငန်းဆောင်ရွက်ခ",
    totalAmount: "စုစုပေါင်းပမာဏ",
    proceedToPayment: "ငွေပေးချေမှုဆက်လုပ်ရန်",
    byProceeding: "ဆက်လုပ်ခြင်းဖြင့် သင်သည် ကျွန်ုပ်တို့၏",
    termsAndConditions: "စည်းကမ်းချက်များနှင့် သတ်မှတ်ချက်များ",
    scanQRCode: "QR ကုဒ်ကို စကင်န်ဖတ်ပါ",
    openApp: "ဖွင့်ပါ",
    andScanQR: "အက်ပ်ကိုဖွင့်ပြီး ဤ QR ကုဒ်ကို စကင်န်ဖတ်ကာ ငွေပေးချေမှုပြီးမြောက်စေပါ",
    waitingForPayment: "ငွေပေးချေမှုအတည်ပြုချက်ကို စောင့်ဆိုင်းနေပါသည်...",
    cancelPayment: "ငွေပေးချေမှုပယ်ဖျက်ရန်",
    paymentSuccessful: "ငွေပေးချေမှုအောင်မြင်ပါသည်!",
    premiumPaymentProcessed: "သင့်ပရီမီယံငွေပေးချေမှုကို အောင်မြင်စွာ ဆောင်ရွက်ပြီးပါပြီ",
    amountPaid: "ပေးချေပြီးသောပမာဏ",
    transactionID: "ငွေလွှဲအမှတ်",
    dateTime: "ရက်စွဲနှင့်အချိန်",
    backToPayments: "ငွေပေးချေမှုများသို့ပြန်သွားရန်",
    downloadReceipt: "ငွေလက်ခံဖြတ်ပိုင်းဒေါင်းလုဒ်လုပ်ရန်",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "mm")) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
