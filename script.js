// =========================================================
// NOIR DETAILING — simple interactions
// =========================================================

const translations = {
  en: {
    pageTitle: "Noir Detailing | Premium Car Care in Amsterdam",
    pageDescription: "Premium auto detailing in Amsterdam: ceramic coating, paint correction and interior care.",
    languageLabel: "Choose language",
    navHome: "Home", navServices: "Services", navGallery: "Gallery", navReviews: "Reviews",
    navAbout: "About Us", navPricing: "Pricing", navContact: "Contact", bookNow: "Book Now",
    menuOpen: "Open menu", menuClose: "Close menu",
    heroEyebrow: "Premium Car Care · Amsterdam", heroTitleStart: "Your car,", heroTitleEm: "flawless", heroTitleEnd: " again.",
    heroVisualAlt: "Water beading on dark coated paint",
    heroVisualKicker: "THE ART OF DETAILING", heroVisualLabel: "CRAFTED BY HAND",
    heroVisualTitle: "A finish worth looking back at.",
    heroVisualBadge: "Precision in every layer",
    heroText: "Hand-crafted detailing, ceramic coatings and paint correction for drivers who notice every detail.",
    bookAppointment: "Book an Appointment", exploreServices: "Explore Services",
    statCars: "Cars detailed", statExperience: "Years of experience", statRating: "Demo rating",
    statsNote: "Fictional figures and rating, not real business data.", reviewDemoTag: "Demo – fictional review",
    servicesEyebrow: "What we do", servicesTitle: "Services crafted for perfection",
    servicesIntro: "Every car is treated by hand, with professional products and an eye for detail.",
    serviceExteriorTitle: "Exterior Detailing",
    serviceExteriorText: "Two-bucket hand wash, decontamination, clay treatment and a deep gloss wax finish.",
    serviceInteriorTitle: "Interior Deep Clean",
    serviceInteriorText: "Steam cleaning, leather care, carpet extraction and odour removal for a showroom cabin.",
    serviceCeramicTitle: "Ceramic Coating",
    serviceCeramicText: "Up to 5 years of protection against rain, salt and UV, with an incredible mirror shine.",
    servicePaintTitle: "Paint Correction",
    servicePaintText: "Machine polishing removes swirls, scratches and holograms to restore deep, clear paint.",
    serviceWheelsTitle: "Wheel & Rim Care",
    serviceWheelsText: "Iron fallout removal, barrel cleaning and a protective coating for your wheels.",
    serviceMobileTitle: "Mobile Service",
    serviceMobileText: "We come to your home or office anywhere in the Amsterdam region. Water and power included.",
    galleryEyebrow: "Gallery preview", galleryTitle: "Details that make the difference",
    galleryIntro: "These sample illustrations are for preview only. Replace them with photos of your own completed work before publishing.",
    galleryLabel1: "Paint correction", galleryCaption1: "Deep, mirror-like gloss",
    galleryLabel2: "Exterior detailing", galleryCaption2: "Ready for the road",
    galleryLabel3: "Premium finish", galleryCaption3: "Care in every detail",
    galleryLabel4: "Ceramic protection", galleryCaption4: "Protection with a shine",
    galleryLabel5: "Showroom finish", galleryCaption5: "Made to turn heads",
    galleryLabel6: "Hand-finished care", galleryCaption6: "Clean down to the last detail",
    galleryAlt1: "Dark sports car with a mirror-like reflection",
    galleryAlt2: "Sports car driving at night with light trails",
    galleryAlt3: "Front view of a dark sports car with its headlights on",
    galleryAlt4: "Water beading on dark coated paint",
    galleryAlt5: "Dark sports car in a showroom under light strips",
    galleryAlt6: "Wash mitt and foam on a dark car panel",
    reviewsEyebrow: "Kind words", reviewsTitle: "Care that speaks for itself",
    reviewsDisclaimer: "All reviews below are fictional examples, not real customer testimonials. Replace them with genuine feedback before publishing.",
    reviewsCarouselRole: "carousel", reviewSlideRole: "slide", reviewsCarouselLabel: "Customer reviews",
    reviewsGroup1: "Reviews 1 to 3 of 9", reviewsGroup2: "Reviews 4 to 6 of 9", reviewsGroup3: "Reviews 7 to 9 of 9",
    fiveStars: "5 out of 5 stars",
    reviewQuote1: "“The paint looks better than the day I bought the car. The whole experience was thoughtful and professional.”",
    reviewQuote2: "“Friendly team, clear communication and a beautiful finish. My car came back spotless inside and out.”",
    reviewQuote3: "“The ceramic coating gives the car an incredible shine, and it is so much easier to keep clean. Highly recommended.”",
    reviewQuote4: "“Booking was easy, the price was clear, and the finish on my car was fantastic. I will definitely be back.”",
    reviewQuote5: "“They took great care of the leather seats and got every corner clean. The interior feels brand new.”",
    reviewQuote6: "“The team explained every step and treated my car with real care. The polished finish looks amazing in the sun.”",
    reviewQuote7: "“The coating makes washing so much easier, and the water beads beautifully. Excellent attention to detail.”",
    reviewQuote8: "“A really professional service from start to finish. They even helped me choose the right package for my car.”",
    reviewQuote9: "“I brought in a car that needed some love and got back a spotless, glossy finish. Great work and friendly people.”",
    reviewService1: "Paint correction", reviewService2: "Interior and exterior detail",
    reviewService3: "Ceramic coating", reviewService4: "Exterior detailing",
    reviewService5: "Interior deep clean", reviewService6: "Paint correction",
    reviewService7: "Ceramic coating", reviewService8: "Signature detail", reviewService9: "Full detail",
    reviewsPrevious: "Show previous reviews", reviewsNext: "Show next reviews",
    pauseButton: "Pause", resumeButton: "Resume",
    pauseReviews: "Pause automatic reviews", resumeReviews: "Resume automatic reviews",
    reviewsRange: "Reviews {start}–{end} of {total}",
    aboutImageAlt: "Polished alloy wheel with a gold brake caliper", aboutBadge: "Since 2017",
    aboutEyebrow: "About us", aboutTitle: "Passion for perfection, Dutch precision.",
    aboutText: "Noir Detailing started in a small garage in Amsterdam-Noord with one simple idea: treat every car as if it were our own. Today our certified team takes care of daily drivers, classics and supercars across North Holland.",
    aboutPoint1: "Certified ceramic coating installers", aboutPoint2: "Eco-friendly, pH-neutral products",
    aboutPoint3: "Fully insured — your car is in safe hands", aboutPoint4: "Satisfaction guarantee on every job",
    aboutButton: "Meet the Team",
    pricingEyebrow: "Pricing", pricingTitle: "Transparent packages",
    pricingIntro: "All prices include 21% VAT. Final price may vary with vehicle size and condition.",
    packageEssential: "Essential", packageSignature: "Signature", packageCeramic: "Ceramic Pro",
    duration2Hours: "approx. 2 hours", duration5Hours: "approx. 5 hours", durationDays: "1–2 days",
    essentialFeature1: "Exterior hand wash", essentialFeature2: "Wheels & tyres cleaned",
    essentialFeature3: "Interior vacuum", essentialFeature4: "Windows inside & out",
    chooseEssential: "Choose Essential", mostPopular: "Most Popular",
    signatureFeature1: "Everything in Essential", signatureFeature2: "Clay bar decontamination",
    signatureFeature3: "Leather clean & condition", signatureFeature4: "6-month sealant protection",
    chooseSignature: "Choose Signature",
    ceramicFeature1: "Everything in Signature", ceramicFeature2: "One-step paint correction",
    ceramicFeature3: "5-year ceramic coating", ceramicFeature4: "Free maintenance wash",
    chooseCeramic: "Choose Ceramic Pro",
    contactEyebrow: "Contact", contactTitle: "Book your detail today",
    contactIntro: "Send us a message and we will reply within 24 hours with a personal quote.",
    contactAddress: "Address", contactPhone: "Phone", contactEmail: "Email", contactHours: "Hours",
    contactHoursValue: "Mon – Sat, 08:00 – 18:00",
    formName: "Name", formNamePlaceholder: "Your name", formEmail: "Email",
    formEmailPlaceholder: "you@example.com", formPackage: "Package",
    formPackageEssential: "Essential – €89", formPackageSignature: "Signature – €249",
    formPackageCeramic: "Ceramic Pro – €899", formPackageUnsure: "Not sure yet",
    formMessage: "Message", formMessagePlaceholder: "Tell us about your car...",
    formDemoNote: "Demo only — this form does not send messages.", formSubmit: "Send Request",
    formError: "Please enter your name and a valid email address.",
    formSuccess: "Your demo request passed validation. No message was sent.",
    footerCompanyNumber: "KvK 00000000", footerDemo: "Demo website"
  },
  pl: {
    pageTitle: "Noir Detailing | Profesjonalny detailing samochodów w Amsterdamie",
    pageDescription: "Profesjonalny detailing samochodowy w Amsterdamie: powłoki ceramiczne, korekta lakieru i pielęgnacja wnętrza.",
    languageLabel: "Wybierz język",
    navHome: "Start", navServices: "Usługi", navGallery: "Galeria", navReviews: "Opinie",
    navAbout: "O nas", navPricing: "Cennik", navContact: "Kontakt", bookNow: "Umów wizytę",
    menuOpen: "Otwórz menu", menuClose: "Zamknij menu",
    heroEyebrow: "Profesjonalna pielęgnacja aut · Amsterdam", heroTitleStart: "Twoje auto,", heroTitleEm: "znów", heroTitleEnd: " bez skazy.",
    heroVisualAlt: "Krople wody na ciemnym, zabezpieczonym lakierze",
    heroVisualKicker: "SZTUKA DETAILINGU", heroVisualLabel: "RĘCZNE WYKOŃCZENIE",
    heroVisualTitle: "Efekt, za którym warto się obejrzeć.",
    heroVisualBadge: "Precyzja w każdej warstwie",
    heroText: "Ręczny detailing, powłoki ceramiczne i korekta lakieru dla kierowców, którzy zwracają uwagę na każdy szczegół.",
    bookAppointment: "Umów wizytę", exploreServices: "Poznaj usługi",
    statCars: "Aut po detailingu", statExperience: "Lat doświadczenia", statRating: "Ocena demo",
    statsNote: "Fikcyjne liczby i ocena, nie są to dane prawdziwej firmy.", reviewDemoTag: "Demo – fikcyjna opinia",
    servicesEyebrow: "Co robimy", servicesTitle: "Usługi dopracowane do perfekcji",
    servicesIntro: "Każde auto pielęgnujemy ręcznie, używając profesjonalnych produktów i dbając o każdy szczegół.",
    serviceExteriorTitle: "Detailing zewnętrzny",
    serviceExteriorText: "Mycie ręczne metodą dwóch wiader, dekontaminacja, glinkowanie i woskowanie zapewniające głęboki połysk.",
    serviceInteriorTitle: "Dokładne czyszczenie wnętrza",
    serviceInteriorText: "Czyszczenie parą, pielęgnacja skóry, pranie dywanów i usuwanie zapachów — wnętrze jak z salonu.",
    serviceCeramicTitle: "Powłoka ceramiczna",
    serviceCeramicText: "Nawet 5 lat ochrony przed deszczem, solą i promieniowaniem UV oraz wyjątkowy lustrzany połysk.",
    servicePaintTitle: "Korekta lakieru",
    servicePaintText: "Polerowanie maszynowe usuwa koliste ślady, rysy i hologramy, przywracając lakierowi głębię i połysk.",
    serviceWheelsTitle: "Pielęgnacja felg",
    serviceWheelsText: "Usuwanie osadów metalicznych, dokładne czyszczenie i zabezpieczenie felg powłoką ochronną.",
    serviceMobileTitle: "Usługa z dojazdem",
    serviceMobileText: "Przyjeżdżamy do domu lub biura w Amsterdamie i okolicach. Zapewniamy wodę i zasilanie.",
    galleryEyebrow: "Galeria przykładowa", galleryTitle: "Detale, które robią różnicę",
    galleryIntro: "To przykładowe ilustracje. Przed publikacją zastąp je zdjęciami własnych realizacji.",
    galleryLabel1: "Korekta lakieru", galleryCaption1: "Głęboki, lustrzany połysk",
    galleryLabel2: "Detailing zewnętrzny", galleryCaption2: "Gotowy do drogi",
    galleryLabel3: "Wykończenie premium", galleryCaption3: "Dbałość o każdy szczegół",
    galleryLabel4: "Ochrona ceramiczna", galleryCaption4: "Połysk i ochrona",
    galleryLabel5: "Wykończenie jak z salonu", galleryCaption5: "Przyciąga spojrzenia",
    galleryLabel6: "Ręczna pielęgnacja", galleryCaption6: "Czystość w każdym detalu",
    galleryAlt1: "Ciemny samochód sportowy z lustrzanym odbiciem",
    galleryAlt2: "Samochód sportowy jadący nocą, ze smugami światła",
    galleryAlt3: "Przód ciemnego samochodu sportowego z włączonymi światłami",
    galleryAlt4: "Krople wody na ciemnym, zabezpieczonym lakierze",
    galleryAlt5: "Ciemny samochód sportowy w salonie pod listwami świetlnymi",
    galleryAlt6: "Gąbka i piana na ciemnej karoserii",
    reviewsEyebrow: "Wasze opinie", reviewsTitle: "Najlepszą rekomendacją jest efekt",
    reviewsDisclaimer: "Poniższe opinie są fikcyjnymi przykładami, a nie prawdziwymi recenzjami klientów. Przed publikacją zastąp je autentycznymi opiniami.",
    reviewsCarouselRole: "karuzela", reviewSlideRole: "slajd", reviewsCarouselLabel: "Opinie klientów",
    reviewsGroup1: "Opinie 1–3 z 9", reviewsGroup2: "Opinie 4–6 z 9", reviewsGroup3: "Opinie 7–9 z 9",
    fiveStars: "5 na 5 gwiazdek",
    reviewQuote1: "„Lakier wygląda lepiej niż w dniu zakupu auta. Cała obsługa była przemyślana i profesjonalna.”",
    reviewQuote2: "„Przyjazny zespół, jasna komunikacja i świetny efekt. Auto wróciło idealnie czyste w środku i na zewnątrz.”",
    reviewQuote3: "„Powłoka ceramiczna nadała autu niesamowity połysk i ułatwia utrzymanie czystości. Gorąco polecam.”",
    reviewQuote4: "„Umówienie wizyty było proste, cena jasna, a efekt świetny. Na pewno wrócę.”",
    reviewQuote5: "„Skóra na fotelach została świetnie wyczyszczona, a każdy zakamarek dopracowany. Wnętrze wygląda jak nowe.”",
    reviewQuote6: "„Zespół wyjaśnił każdy etap i naprawdę zadbał o moje auto. Wypolerowany lakier pięknie wygląda w słońcu.”",
    reviewQuote7: "„Powłoka znacznie ułatwia mycie, a woda świetnie z niej spływa. Doskonała dbałość o szczegóły.”",
    reviewQuote8: "„Bardzo profesjonalna obsługa od początku do końca. Zespół pomógł mi też wybrać odpowiedni pakiet.”",
    reviewQuote9: "„Oddałem auto wymagające odświeżenia, a odebrałem idealnie czyste i lśniące. Świetna praca i miła obsługa.”",
    reviewService1: "Korekta lakieru", reviewService2: "Detailing wnętrza i nadwozia",
    reviewService3: "Powłoka ceramiczna", reviewService4: "Detailing zewnętrzny",
    reviewService5: "Dokładne czyszczenie wnętrza", reviewService6: "Korekta lakieru",
    reviewService7: "Powłoka ceramiczna", reviewService8: "Pakiet Signature", reviewService9: "Pełny detailing",
    reviewsPrevious: "Pokaż poprzednie opinie", reviewsNext: "Pokaż kolejne opinie",
    pauseButton: "Wstrzymaj", resumeButton: "Wznów",
    pauseReviews: "Wstrzymaj automatyczną zmianę opinii", resumeReviews: "Wznów automatyczną zmianę opinii",
    reviewsRange: "Opinie {start}–{end} z {total}",
    aboutImageAlt: "Wypolerowana felga ze złotym zaciskiem hamulca", aboutBadge: "Od 2017 roku",
    aboutEyebrow: "O nas", aboutTitle: "Pasja do perfekcji i holenderska precyzja.",
    aboutText: "Firma Noir Detailing rozpoczęła działalność w małym garażu w Amsterdamie-Noord. Przyświecała nam prosta idea: traktować każde auto jak własne. Dziś nasz certyfikowany zespół dba o auta używane na co dzień, klasyki i samochody sportowe w całej Holandii Północnej.",
    aboutPoint1: "Certyfikowani specjaliści od powłok ceramicznych", aboutPoint2: "Ekologiczne produkty o neutralnym pH",
    aboutPoint3: "Pełne ubezpieczenie — Twoje auto jest w dobrych rękach", aboutPoint4: "Gwarancja satysfakcji przy każdej usłudze",
    aboutButton: "Poznaj zespół",
    pricingEyebrow: "Cennik", pricingTitle: "Przejrzyste pakiety",
    pricingIntro: "Wszystkie ceny zawierają 21% VAT. Cena końcowa może zależeć od rozmiaru i stanu auta.",
    packageEssential: "Essential", packageSignature: "Signature", packageCeramic: "Ceramic Pro",
    duration2Hours: "około 2 godzin", duration5Hours: "około 5 godzin", durationDays: "1–2 dni",
    essentialFeature1: "Ręczne mycie nadwozia", essentialFeature2: "Czyszczenie felg i opon",
    essentialFeature3: "Odkurzanie wnętrza", essentialFeature4: "Mycie szyb od wewnątrz i zewnątrz",
    chooseEssential: "Wybierz Essential", mostPopular: "Najczęściej wybierany",
    signatureFeature1: "Wszystko z pakietu Essential", signatureFeature2: "Dekontaminacja glinką",
    signatureFeature3: "Czyszczenie i pielęgnacja skóry", signatureFeature4: "6-miesięczne zabezpieczenie lakieru",
    chooseSignature: "Wybierz Signature",
    ceramicFeature1: "Wszystko z pakietu Signature", ceramicFeature2: "Jednoetapowa korekta lakieru",
    ceramicFeature3: "5-letnia powłoka ceramiczna", ceramicFeature4: "Bezpłatne mycie pielęgnacyjne",
    chooseCeramic: "Wybierz Ceramic Pro",
    contactEyebrow: "Kontakt", contactTitle: "Umów się na pielęgnację auta już dziś",
    contactIntro: "Napisz do nas, a w ciągu 24 godzin odpowiemy i przygotujemy indywidualną wycenę.",
    contactAddress: "Adres", contactPhone: "Telefon", contactEmail: "E-mail", contactHours: "Godziny",
    contactHoursValue: "Pon. – sob., 08:00–18:00",
    formName: "Imię", formNamePlaceholder: "Twoje imię", formEmail: "E-mail",
    formEmailPlaceholder: "ty@example.com", formPackage: "Pakiet",
    formPackageEssential: "Essential – €89", formPackageSignature: "Signature – €249",
    formPackageCeramic: "Ceramic Pro – €899", formPackageUnsure: "Jeszcze nie wiem",
    formMessage: "Wiadomość", formMessagePlaceholder: "Napisz coś o swoim aucie...",
    formDemoNote: "Wersja demonstracyjna — formularz nie wysyła wiadomości.", formSubmit: "Wyślij zapytanie",
    formError: "Podaj imię i prawidłowy adres e-mail.",
    formSuccess: "Dane formularza są poprawne. Wiadomość nie została wysłana.",
    footerCompanyNumber: "Nr KvK: 00000000", footerDemo: "Strona demonstracyjna"
  },
  de: {
    pageTitle: "Noir Detailing | Premium-Autopflege in Amsterdam",
    pageDescription: "Premium-Fahrzeugaufbereitung in Amsterdam: Keramikversiegelung, Lackkorrektur und Innenraumpflege.",
    languageLabel: "Sprache auswählen",
    navHome: "Start", navServices: "Leistungen", navGallery: "Galerie", navReviews: "Bewertungen",
    navAbout: "Über uns", navPricing: "Preise", navContact: "Kontakt", bookNow: "Termin buchen",
    menuOpen: "Menü öffnen", menuClose: "Menü schließen",
    heroEyebrow: "Premium-Autopflege · Amsterdam", heroTitleStart: "Ihr Auto,", heroTitleEm: "makellos", heroTitleEnd: " wie neu.",
    heroVisualAlt: "Wasserperlen auf dunklem, versiegeltem Lack",
    heroVisualKicker: "DIE KUNST DER FAHRZEUGPFLEGE", heroVisualLabel: "HANDVERARBEITET",
    heroVisualTitle: "Ein Finish, das sich sehen lassen kann.",
    heroVisualBadge: "Präzision in jeder Schicht",
    heroText: "Handgefertigte Fahrzeugpflege, Keramikversiegelungen und Lackkorrekturen für Fahrer mit Blick fürs Detail.",
    bookAppointment: "Termin vereinbaren", exploreServices: "Leistungen entdecken",
    statCars: "Aufbereitete Autos", statExperience: "Jahre Erfahrung", statRating: "Demo-Bewertung",
    statsNote: "Fiktive Zahlen und Bewertung, keine echten Geschäftsdaten.", reviewDemoTag: "Demo – fiktive Bewertung",
    servicesEyebrow: "Unsere Leistungen", servicesTitle: "Pflege bis ins Detail",
    servicesIntro: "Wir pflegen jedes Auto von Hand, mit professionellen Produkten und einem geschulten Blick fürs Detail.",
    serviceExteriorTitle: "Außenaufbereitung",
    serviceExteriorText: "Handwäsche mit der Zwei-Eimer-Methode, Dekontamination, Knetbehandlung und glänzende Wachsversiegelung.",
    serviceInteriorTitle: "Gründliche Innenreinigung",
    serviceInteriorText: "Dampfreinigung, Lederpflege, Teppichreinigung und Geruchsentfernung für einen Innenraum wie neu.",
    serviceCeramicTitle: "Keramikversiegelung",
    serviceCeramicText: "Bis zu 5 Jahre Schutz vor Regen, Streusalz und UV-Strahlung – mit beeindruckendem Spiegelglanz.",
    servicePaintTitle: "Lackkorrektur",
    servicePaintText: "Maschinelles Polieren entfernt Kratzer, Waschspuren und Hologramme und bringt die Lacktiefe zurück.",
    serviceWheelsTitle: "Felgenpflege",
    serviceWheelsText: "Entfernung von Bremsstaub, gründliche Reinigung und schützende Versiegelung Ihrer Felgen.",
    serviceMobileTitle: "Mobiler Service",
    serviceMobileText: "Wir kommen zu Ihnen nach Hause oder ins Büro im Raum Amsterdam. Wasser und Strom inklusive.",
    galleryEyebrow: "Galerie – Beispiele", galleryTitle: "Details machen den Unterschied",
    galleryIntro: "Diese Illustrationen dienen als Beispiele. Ersetzen Sie sie vor der Veröffentlichung durch Fotos eigener Arbeiten.",
    galleryLabel1: "Lackkorrektur", galleryCaption1: "Tiefe, spiegelnde Brillanz",
    galleryLabel2: "Außenaufbereitung", galleryCaption2: "Bereit für die Straße",
    galleryLabel3: "Premium-Finish", galleryCaption3: "Sorgfalt bis ins Detail",
    galleryLabel4: "Keramikschutz", galleryCaption4: "Glanz und Schutz",
    galleryLabel5: "Showroom-Finish", galleryCaption5: "Ein echter Blickfang",
    galleryLabel6: "Handveredelte Pflege", galleryCaption6: "Sauber bis ins kleinste Detail",
    galleryAlt1: "Dunkler Sportwagen mit spiegelnder Reflexion",
    galleryAlt2: "Sportwagen bei Nacht mit Lichtspuren",
    galleryAlt3: "Frontansicht eines dunklen Sportwagens mit eingeschaltetem Licht",
    galleryAlt4: "Wasserperlen auf dunklem, versiegeltem Lack",
    galleryAlt5: "Dunkler Sportwagen im Ausstellungsraum unter Lichtleisten",
    galleryAlt6: "Waschhandschuh und Schaum auf dunkler Karosserie",
    reviewsEyebrow: "Kundenstimmen", reviewsTitle: "Qualität, die für sich spricht",
    reviewsDisclaimer: "Alle folgenden Bewertungen sind erfundene Beispiele und keine echten Kundenmeinungen. Ersetzen Sie sie vor der Veröffentlichung durch authentisches Feedback.",
    reviewsCarouselRole: "Karussell", reviewSlideRole: "Folie", reviewsCarouselLabel: "Kundenbewertungen",
    reviewsGroup1: "Bewertungen 1 bis 3 von 9", reviewsGroup2: "Bewertungen 4 bis 6 von 9", reviewsGroup3: "Bewertungen 7 bis 9 von 9",
    fiveStars: "5 von 5 Sternen",
    reviewQuote1: "„Der Lack sieht besser aus als am Tag des Kaufs. Der ganze Ablauf war aufmerksam und professionell.“",
    reviewQuote2: "„Ein freundliches Team, klare Kommunikation und ein tolles Ergebnis. Mein Auto war innen und außen makellos.“",
    reviewQuote3: "„Die Keramikversiegelung sorgt für unglaublichen Glanz und erleichtert die Reinigung. Sehr empfehlenswert.“",
    reviewQuote4: "„Die Terminbuchung war einfach, der Preis transparent und das Ergebnis fantastisch. Ich komme wieder.“",
    reviewQuote5: "„Die Ledersitze wurden hervorragend gepflegt und jede Ecke gründlich gereinigt. Der Innenraum wirkt wie neu.“",
    reviewQuote6: "„Das Team erklärte jeden Schritt und behandelte mein Auto sehr sorgfältig. Der polierte Lack glänzt in der Sonne.“",
    reviewQuote7: "„Dank der Versiegelung lässt sich das Auto viel leichter waschen. Wasser perlt wunderbar ab.“",
    reviewQuote8: "„Von Anfang bis Ende ein sehr professioneller Service. Bei der Paketwahl wurde ich gut beraten.“",
    reviewQuote9: "„Mein pflegebedürftiges Auto kam makellos und glänzend zurück. Tolle Arbeit und ein freundliches Team.“",
    reviewService1: "Lackkorrektur", reviewService2: "Innen- und Außenaufbereitung",
    reviewService3: "Keramikversiegelung", reviewService4: "Außenaufbereitung",
    reviewService5: "Gründliche Innenreinigung", reviewService6: "Lackkorrektur",
    reviewService7: "Keramikversiegelung", reviewService8: "Signature-Aufbereitung", reviewService9: "Komplettaufbereitung",
    reviewsPrevious: "Vorherige Bewertungen anzeigen", reviewsNext: "Weitere Bewertungen anzeigen",
    pauseButton: "Pause", resumeButton: "Weiter",
    pauseReviews: "Automatischen Bewertungswechsel pausieren", resumeReviews: "Automatischen Bewertungswechsel fortsetzen",
    reviewsRange: "Bewertungen {start}–{end} von {total}",
    aboutImageAlt: "Polierte Felge mit goldenem Bremssattel", aboutBadge: "Seit 2017",
    aboutEyebrow: "Über uns", aboutTitle: "Leidenschaft für Perfektion und niederländische Präzision.",
    aboutText: "Noir Detailing begann in einer kleinen Garage in Amsterdam-Noord mit einer einfachen Idee: Jedes Auto so zu behandeln, als wäre es unser eigenes. Heute betreut unser zertifiziertes Team Alltagsautos, Klassiker und Sportwagen in ganz Nordholland.",
    aboutPoint1: "Zertifizierte Fachleute für Keramikversiegelungen", aboutPoint2: "Umweltfreundliche, pH-neutrale Produkte",
    aboutPoint3: "Voll versichert – Ihr Auto ist in sicheren Händen", aboutPoint4: "Zufriedenheitsgarantie bei jedem Auftrag",
    aboutButton: "Unser Team kennenlernen",
    pricingEyebrow: "Preise", pricingTitle: "Transparente Pakete",
    pricingIntro: "Alle Preise enthalten 21 % MwSt. Der Endpreis hängt von Größe und Zustand des Fahrzeugs ab.",
    packageEssential: "Essential", packageSignature: "Signature", packageCeramic: "Ceramic Pro",
    duration2Hours: "ca. 2 Stunden", duration5Hours: "ca. 5 Stunden", durationDays: "1–2 Tage",
    essentialFeature1: "Handwäsche außen", essentialFeature2: "Felgen und Reifen reinigen",
    essentialFeature3: "Innenraum saugen", essentialFeature4: "Scheiben innen und außen reinigen",
    chooseEssential: "Essential wählen", mostPopular: "Am beliebtesten",
    signatureFeature1: "Alles aus Essential", signatureFeature2: "Dekontamination mit Reinigungsknete",
    signatureFeature3: "Leder reinigen und pflegen", signatureFeature4: "6 Monate Lackschutz",
    chooseSignature: "Signature wählen",
    ceramicFeature1: "Alles aus Signature", ceramicFeature2: "Einstufige Lackkorrektur",
    ceramicFeature3: "5 Jahre Keramikversiegelung", ceramicFeature4: "Kostenlose Pflegewäsche",
    chooseCeramic: "Ceramic Pro wählen",
    contactEyebrow: "Kontakt", contactTitle: "Buchen Sie Ihre Aufbereitung",
    contactIntro: "Schreiben Sie uns. Wir antworten innerhalb von 24 Stunden mit einem persönlichen Angebot.",
    contactAddress: "Adresse", contactPhone: "Telefon", contactEmail: "E-Mail", contactHours: "Öffnungszeiten",
    contactHoursValue: "Mo. – Sa., 08:00–18:00 Uhr",
    formName: "Name", formNamePlaceholder: "Ihr Name", formEmail: "E-Mail",
    formEmailPlaceholder: "sie@beispiel.de", formPackage: "Paket",
    formPackageEssential: "Essential – €89", formPackageSignature: "Signature – €249",
    formPackageCeramic: "Ceramic Pro – €899", formPackageUnsure: "Noch unsicher",
    formMessage: "Nachricht", formMessagePlaceholder: "Erzählen Sie uns von Ihrem Auto...",
    formDemoNote: "Demo-Version – dieses Formular versendet keine Nachrichten.", formSubmit: "Anfrage senden",
    formError: "Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse ein.",
    formSuccess: "Die Demo-Anfrage wurde geprüft. Es wurde keine Nachricht versendet.",
    footerCompanyNumber: "KvK 00000000", footerDemo: "Demoseite"
  },
  es: {
    pageTitle: "Noir Detailing | Cuidado prémium del automóvil en Ámsterdam",
    pageDescription: "Detailing prémium en Ámsterdam: revestimiento cerámico, corrección de pintura y cuidado interior.",
    languageLabel: "Elegir idioma",
    navHome: "Inicio", navServices: "Servicios", navGallery: "Galería", navReviews: "Opiniones",
    navAbout: "Nosotros", navPricing: "Precios", navContact: "Contacto", bookNow: "Reservar",
    menuOpen: "Abrir menú", menuClose: "Cerrar menú",
    heroEyebrow: "Cuidado prémium del automóvil · Ámsterdam", heroTitleStart: "Tu coche,", heroTitleEm: "impecable", heroTitleEnd: " otra vez.",
    heroVisualAlt: "Gotas de agua sobre pintura oscura protegida",
    heroVisualKicker: "EL ARTE DEL DETAILING", heroVisualLabel: "ACABADO A MANO",
    heroVisualTitle: "Un acabado que merece otra mirada.",
    heroVisualBadge: "Precisión en cada capa",
    heroText: "Detailing artesanal, recubrimientos cerámicos y corrección de pintura para quienes cuidan cada detalle.",
    bookAppointment: "Pedir una cita", exploreServices: "Ver servicios",
    statCars: "Coches detallados", statExperience: "Años de experiencia", statRating: "Valoración demo",
    statsNote: "Cifras y valoración ficticias, no son datos de una empresa real.", reviewDemoTag: "Demo – opinión ficticia",
    servicesEyebrow: "Qué hacemos", servicesTitle: "Servicios cuidados al detalle",
    servicesIntro: "Cuidamos cada coche a mano con productos profesionales y atención a cada detalle.",
    serviceExteriorTitle: "Detailing exterior",
    serviceExteriorText: "Lavado a mano con dos cubos, descontaminación, tratamiento con arcilla y cera de alto brillo.",
    serviceInteriorTitle: "Limpieza profunda interior",
    serviceInteriorText: "Limpieza con vapor, cuidado del cuero, lavado de alfombras y eliminación de olores.",
    serviceCeramicTitle: "Recubrimiento cerámico",
    serviceCeramicText: "Hasta 5 años de protección contra lluvia, sal y rayos UV, con un increíble brillo espejo.",
    servicePaintTitle: "Corrección de pintura",
    servicePaintText: "El pulido a máquina elimina marcas, arañazos y hologramas para recuperar la profundidad de la pintura.",
    serviceWheelsTitle: "Cuidado de llantas",
    serviceWheelsText: "Eliminación de partículas de hierro, limpieza a fondo y recubrimiento protector para las llantas.",
    serviceMobileTitle: "Servicio a domicilio",
    serviceMobileText: "Vamos a su casa o trabajo en la zona de Ámsterdam. Incluimos agua y electricidad.",
    galleryEyebrow: "Galería de ejemplo", galleryTitle: "Los detalles marcan la diferencia",
    galleryIntro: "Estas ilustraciones son ejemplos. Antes de publicar, sustitúyalas por fotos de sus propios trabajos.",
    galleryLabel1: "Corrección de pintura", galleryCaption1: "Brillo profundo como un espejo",
    galleryLabel2: "Detailing exterior", galleryCaption2: "Listo para salir",
    galleryLabel3: "Acabado prémium", galleryCaption3: "Cuidado en cada detalle",
    galleryLabel4: "Protección cerámica", galleryCaption4: "Protección con brillo",
    galleryLabel5: "Acabado de exposición", galleryCaption5: "Para atraer todas las miradas",
    galleryLabel6: "Cuidado artesanal", galleryCaption6: "Limpio hasta el último detalle",
    galleryAlt1: "Coche deportivo oscuro con reflejo de espejo",
    galleryAlt2: "Coche deportivo de noche con estelas de luz",
    galleryAlt3: "Vista frontal de un deportivo oscuro con los faros encendidos",
    galleryAlt4: "Gotas de agua sobre pintura oscura protegida",
    galleryAlt5: "Deportivo oscuro en una sala de exposición bajo tiras de luz",
    galleryAlt6: "Guante de lavado y espuma sobre carrocería oscura",
    reviewsEyebrow: "Lo que dicen nuestros clientes", reviewsTitle: "La calidad habla por sí sola",
    reviewsDisclaimer: "Todas las opiniones siguientes son ejemplos ficticios, no testimonios reales. Sustitúyalas por opiniones auténticas antes de publicar.",
    reviewsCarouselRole: "carrusel", reviewSlideRole: "diapositiva", reviewsCarouselLabel: "Opiniones de clientes",
    reviewsGroup1: "Opiniones 1 a 3 de 9", reviewsGroup2: "Opiniones 4 a 6 de 9", reviewsGroup3: "Opiniones 7 a 9 de 9",
    fiveStars: "5 de 5 estrellas",
    reviewQuote1: "«La pintura está mejor que el día que compré el coche. Todo el servicio fue atento y profesional.»",
    reviewQuote2: "«Un equipo amable, comunicación clara y un acabado precioso. El coche quedó impecable por dentro y por fuera.»",
    reviewQuote3: "«El recubrimiento cerámico le da un brillo increíble y facilita mucho la limpieza. Muy recomendable.»",
    reviewQuote4: "«Reservar fue fácil, el precio estaba claro y el resultado fue fantástico. Sin duda volveré.»",
    reviewQuote5: "«Cuidaron muy bien los asientos de cuero y limpiaron cada rincón. El interior parece nuevo.»",
    reviewQuote6: "«El equipo me explicó cada paso y cuidó mucho mi coche. La pintura pulida luce increíble al sol.»",
    reviewQuote7: "«El recubrimiento facilita el lavado y el agua resbala perfectamente. Gran atención al detalle.»",
    reviewQuote8: "«Un servicio muy profesional de principio a fin. También me ayudaron a elegir el paquete adecuado.»",
    reviewQuote9: "«Llevé un coche que necesitaba cuidados y me devolvieron un acabado impecable y brillante. Gran trabajo.»",
    reviewService1: "Corrección de pintura", reviewService2: "Detailing interior y exterior",
    reviewService3: "Recubrimiento cerámico", reviewService4: "Detailing exterior",
    reviewService5: "Limpieza profunda interior", reviewService6: "Corrección de pintura",
    reviewService7: "Recubrimiento cerámico", reviewService8: "Detailing Signature", reviewService9: "Detailing completo",
    reviewsPrevious: "Ver opiniones anteriores", reviewsNext: "Ver más opiniones",
    pauseButton: "Pausar", resumeButton: "Reanudar",
    pauseReviews: "Pausar el cambio automático de opiniones", resumeReviews: "Reanudar el cambio automático de opiniones",
    reviewsRange: "Opiniones {start}–{end} de {total}",
    aboutImageAlt: "Llanta pulida con pinza de freno dorada", aboutBadge: "Desde 2017",
    aboutEyebrow: "Sobre nosotros", aboutTitle: "Pasión por la perfección y precisión neerlandesa.",
    aboutText: "Noir Detailing comenzó en un pequeño garaje de Ámsterdam-Noord con una idea sencilla: tratar cada coche como si fuera nuestro. Hoy nuestro equipo certificado cuida coches de uso diario, clásicos y deportivos en toda Holanda Septentrional.",
    aboutPoint1: "Instaladores certificados de recubrimientos cerámicos", aboutPoint2: "Productos ecológicos con pH neutro",
    aboutPoint3: "Totalmente asegurados: su coche está en buenas manos", aboutPoint4: "Garantía de satisfacción en cada servicio",
    aboutButton: "Conozca al equipo",
    pricingEyebrow: "Precios", pricingTitle: "Paquetes transparentes",
    pricingIntro: "Todos los precios incluyen el 21 % de IVA. El precio final puede variar según el tamaño y estado del vehículo.",
    packageEssential: "Essential", packageSignature: "Signature", packageCeramic: "Ceramic Pro",
    duration2Hours: "aprox. 2 horas", duration5Hours: "aprox. 5 horas", durationDays: "1–2 días",
    essentialFeature1: "Lavado exterior a mano", essentialFeature2: "Limpieza de llantas y neumáticos",
    essentialFeature3: "Aspirado interior", essentialFeature4: "Limpieza de cristales por dentro y por fuera",
    chooseEssential: "Elegir Essential", mostPopular: "Más popular",
    signatureFeature1: "Todo lo incluido en Essential", signatureFeature2: "Descontaminación con barra de arcilla",
    signatureFeature3: "Limpieza y cuidado del cuero", signatureFeature4: "Protección sellante durante 6 meses",
    chooseSignature: "Elegir Signature",
    ceramicFeature1: "Todo lo incluido en Signature", ceramicFeature2: "Corrección de pintura en un paso",
    ceramicFeature3: "Recubrimiento cerámico de 5 años", ceramicFeature4: "Lavado de mantenimiento gratis",
    chooseCeramic: "Elegir Ceramic Pro",
    contactEyebrow: "Contacto", contactTitle: "Reserve su detailing hoy",
    contactIntro: "Envíenos un mensaje y responderemos en 24 horas con un presupuesto personalizado.",
    contactAddress: "Dirección", contactPhone: "Teléfono", contactEmail: "Correo electrónico", contactHours: "Horario",
    contactHoursValue: "Lun. – sáb., 08:00–18:00",
    formName: "Nombre", formNamePlaceholder: "Su nombre", formEmail: "Correo electrónico",
    formEmailPlaceholder: "usted@ejemplo.com", formPackage: "Paquete",
    formPackageEssential: "Essential – €89", formPackageSignature: "Signature – €249",
    formPackageCeramic: "Ceramic Pro – €899", formPackageUnsure: "Aún no lo sé",
    formMessage: "Mensaje", formMessagePlaceholder: "Cuéntenos sobre su coche...",
    formDemoNote: "Solo demostración: este formulario no envía mensajes.", formSubmit: "Enviar solicitud",
    formError: "Introduzca su nombre y una dirección de correo electrónico válida.",
    formSuccess: "La solicitud de demostración se ha validado. No se envió ningún mensaje.",
    footerCompanyNumber: "KvK 00000000", footerDemo: "Sitio web de demostración"
  },
  nl: {
    pageTitle: "Noir Detailing | Premium autoverzorging in Amsterdam",
    pageDescription: "Premium autodetailing in Amsterdam: keramische coating, lakcorrectie en interieurverzorging.",
    languageLabel: "Kies een taal",
    navHome: "Home", navServices: "Diensten", navGallery: "Galerij", navReviews: "Reviews",
    navAbout: "Over ons", navPricing: "Prijzen", navContact: "Contact", bookNow: "Afspraak maken",
    menuOpen: "Menu openen", menuClose: "Menu sluiten",
    heroEyebrow: "Premium autoverzorging · Amsterdam", heroTitleStart: "Uw auto,", heroTitleEm: "weer als nieuw", heroTitleEnd: ".",
    heroVisualAlt: "Waterdruppels op donkere, beschermde lak",
    heroVisualKicker: "DE KUNST VAN DETAILING", heroVisualLabel: "MET DE HAND AFGEWERKT",
    heroVisualTitle: "Een afwerking om trots op te zijn.",
    heroVisualBadge: "Precisie in elke laag",
    heroText: "Vakkundige detailing, keramische coatings en lakcorrectie voor automobilisten die oog hebben voor elk detail.",
    bookAppointment: "Afspraak maken", exploreServices: "Bekijk onze diensten",
    statCars: "Auto's behandeld", statExperience: "Jaar ervaring", statRating: "Demobeoordeling",
    statsNote: "Fictieve cijfers en beoordeling, geen echte bedrijfsgegevens.", reviewDemoTag: "Demo – fictieve review",
    servicesEyebrow: "Onze diensten", servicesTitle: "Vakmanschap tot in de perfectie",
    servicesIntro: "Elke auto wordt met de hand verzorgd, met professionele producten en oog voor detail.",
    serviceExteriorTitle: "Exterieur detailing",
    serviceExteriorText: "Handwas met de twee-emmermethode, decontaminatie, kleibehandeling en een diep glanzende waslaag.",
    serviceInteriorTitle: "Grondige interieurreiniging",
    serviceInteriorText: "Stoomreiniging, lederverzorging, tapijtreiniging en geurverwijdering voor een interieur als nieuw.",
    serviceCeramicTitle: "Keramische coating",
    serviceCeramicText: "Tot 5 jaar bescherming tegen regen, strooizout en uv-straling, met een indrukwekkende spiegelglans.",
    servicePaintTitle: "Lakcorrectie",
    servicePaintText: "Machinaal polijsten verwijdert swirls, krassen en hologrammen en herstelt de diepe glans van de lak.",
    serviceWheelsTitle: "Velgenverzorging",
    serviceWheelsText: "Verwijdering van remstof, grondige reiniging en een beschermende coating voor uw velgen.",
    serviceMobileTitle: "Mobiele service",
    serviceMobileText: "We komen bij u thuis of op kantoor in de regio Amsterdam. Water en stroom inbegrepen.",
    galleryEyebrow: "Voorbeeldgalerij", galleryTitle: "Details maken het verschil",
    galleryIntro: "Deze illustraties zijn voorbeelden. Vervang ze vóór publicatie door foto's van uw eigen werk.",
    galleryLabel1: "Lakcorrectie", galleryCaption1: "Diepe, spiegelende glans",
    galleryLabel2: "Exterieur detailing", galleryCaption2: "Klaar voor de weg",
    galleryLabel3: "Premium afwerking", galleryCaption3: "Aandacht voor elk detail",
    galleryLabel4: "Keramische bescherming", galleryCaption4: "Bescherming met glans",
    galleryLabel5: "Showroomafwerking", galleryCaption5: "Een echte blikvanger",
    galleryLabel6: "Met de hand verzorgd", galleryCaption6: "Schoon tot in het kleinste detail",
    galleryAlt1: "Donkere sportwagen met spiegelende weerkaatsing",
    galleryAlt2: "Sportwagen in de nacht met lichtsporen",
    galleryAlt3: "Vooraanzicht van een donkere sportwagen met koplampen aan",
    galleryAlt4: "Waterdruppels op donkere, beschermde lak",
    galleryAlt5: "Donkere sportwagen in een showroom onder lichtlijnen",
    galleryAlt6: "Washandschoen en schuim op een donkere carrosserie",
    reviewsEyebrow: "Ervaringen van klanten", reviewsTitle: "Kwaliteit spreekt voor zich",
    reviewsDisclaimer: "Alle onderstaande reviews zijn fictieve voorbeelden en geen echte klantbeoordelingen. Vervang ze vóór publicatie door echte feedback.",
    reviewsCarouselRole: "carrousel", reviewSlideRole: "dia", reviewsCarouselLabel: "Klantbeoordelingen",
    reviewsGroup1: "Reviews 1 tot 3 van 9", reviewsGroup2: "Reviews 4 tot 6 van 9", reviewsGroup3: "Reviews 7 tot 9 van 9",
    fiveStars: "5 van de 5 sterren",
    reviewQuote1: "“De lak ziet er beter uit dan op de dag dat ik de auto kocht. De hele ervaring was zorgvuldig en professioneel.”",
    reviewQuote2: "“Een vriendelijk team, duidelijke communicatie en een prachtig resultaat. Mijn auto was van binnen en buiten brandschoon.”",
    reviewQuote3: "“De keramische coating geeft de auto een ongelooflijke glans en maakt schoonmaken veel makkelijker. Een echte aanrader.”",
    reviewQuote4: "“Een afspraak maken was eenvoudig, de prijs was duidelijk en het resultaat fantastisch. Ik kom zeker terug.”",
    reviewQuote5: "“De leren stoelen zijn prachtig verzorgd en elk hoekje is schoongemaakt. Het interieur voelt als nieuw.”",
    reviewQuote6: "“Het team legde elke stap uit en behandelde mijn auto met veel zorg. De gepolijste lak glanst prachtig in de zon.”",
    reviewQuote7: "“Dankzij de coating is wassen veel makkelijker en parelt het water mooi af. Uitstekende aandacht voor detail.”",
    reviewQuote8: "“Van begin tot eind een zeer professionele service. Ze hielpen me ook het juiste pakket te kiezen.”",
    reviewQuote9: "“Mijn auto kon wel wat liefde gebruiken en kwam brandschoon en glanzend terug. Geweldig werk en vriendelijke mensen.”",
    reviewService1: "Lakcorrectie", reviewService2: "Interieur- en exterieurdetailing",
    reviewService3: "Keramische coating", reviewService4: "Exterieur detailing",
    reviewService5: "Grondige interieurreiniging", reviewService6: "Lakcorrectie",
    reviewService7: "Keramische coating", reviewService8: "Signature-detailing", reviewService9: "Complete detailing",
    reviewsPrevious: "Vorige reviews bekijken", reviewsNext: "Volgende reviews bekijken",
    pauseButton: "Pauzeren", resumeButton: "Hervatten",
    pauseReviews: "Automatisch wisselen van reviews pauzeren",
    resumeReviews: "Automatisch wisselen van reviews hervatten",
    reviewsRange: "Reviews {start}–{end} van {total}",
    aboutImageAlt: "Gepolijste velg met gouden remklauw",
    aboutBadge: "Sinds 2017", aboutEyebrow: "Over ons",
    aboutTitle: "Passie voor perfectie en Nederlandse precisie.",
    aboutText: "Noir Detailing begon in een kleine garage in Amsterdam-Noord met één eenvoudig idee: elke auto behandelen alsof het onze eigen auto is. Vandaag verzorgt ons gecertificeerde team dagelijkse auto's, klassiekers en sportwagens in heel Noord-Holland.",
    aboutPoint1: "Gecertificeerde installateurs van keramische coatings",
    aboutPoint2: "Milieuvriendelijke producten met een neutrale pH",
    aboutPoint3: "Volledig verzekerd — uw auto is in veilige handen",
    aboutPoint4: "Tevredenheidsgarantie bij elke behandeling",
    aboutButton: "Ontmoet het team",
    pricingEyebrow: "Prijzen", pricingTitle: "Duidelijke pakketten",
    pricingIntro: "Alle prijzen zijn inclusief 21% btw. De uiteindelijke prijs hangt af van de grootte en staat van de auto.",
    packageEssential: "Essential", packageSignature: "Signature", packageCeramic: "Ceramic Pro",
    duration2Hours: "ongeveer 2 uur", duration5Hours: "ongeveer 5 uur", durationDays: "1–2 dagen",
    essentialFeature1: "Handwas van de buitenkant", essentialFeature2: "Velgen en banden reinigen",
    essentialFeature3: "Interieur stofzuigen", essentialFeature4: "Ramen binnen en buiten reinigen",
    chooseEssential: "Kies Essential", mostPopular: "Meest gekozen",
    signatureFeature1: "Alles van Essential", signatureFeature2: "Decontaminatie met klei",
    signatureFeature3: "Leer reinigen en verzorgen", signatureFeature4: "Zes maanden lakbescherming",
    chooseSignature: "Kies Signature",
    ceramicFeature1: "Alles van Signature", ceramicFeature2: "Lakcorrectie in één stap",
    ceramicFeature3: "Keramische coating voor vijf jaar", ceramicFeature4: "Gratis onderhoudswasbeurt",
    chooseCeramic: "Kies Ceramic Pro",
    contactEyebrow: "Contact", contactTitle: "Plan vandaag uw detailingafspraak",
    contactIntro: "Stuur ons een bericht. Binnen 24 uur ontvangt u een persoonlijke prijsopgave.",
    contactAddress: "Adres", contactPhone: "Telefoon", contactEmail: "E-mail",
    contactHours: "Openingstijden", contactHoursValue: "Ma. – za., 08:00–18:00",
    formName: "Naam", formNamePlaceholder: "Uw naam", formEmail: "E-mail",
    formEmailPlaceholder: "u@voorbeeld.nl", formPackage: "Pakket",
    formPackageEssential: "Essential – €89", formPackageSignature: "Signature – €249",
    formPackageCeramic: "Ceramic Pro – €899", formPackageUnsure: "Ik weet het nog niet",
    formMessage: "Bericht", formMessagePlaceholder: "Vertel ons over uw auto...",
    formDemoNote: "Demoversie — dit formulier verstuurt geen berichten.",
    formSubmit: "Aanvraag versturen",
    formError: "Vul uw naam en een geldig e-mailadres in.",
    formSuccess: "De demo-aanvraag is gecontroleerd. Er is geen bericht verstuurd.",
    footerCompanyNumber: "KvK 00000000", footerDemo: "Demowebsite"
  }
};

const languageSelect = document.getElementById("languageSelect");
let currentLanguage = "en";
let formStatusKey = "";

function translate(key, values = {}) {
  const text = translations[currentLanguage][key] ?? translations.en[key];
  return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

function updateLanguage(language) {
  currentLanguage = Object.prototype.hasOwnProperty.call(translations, language) ? language : "en";
  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", translate(element.dataset.i18nContent));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-aria-roledescription]").forEach((element) => {
    element.setAttribute(
      "aria-roledescription",
      translate(element.dataset.i18nAriaRoledescription)
    );
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", translate(element.dataset.i18nAlt));
  });

  const menuElement = document.getElementById("menuToggle");
  const menuIsOpen = document.getElementById("navLinks")?.classList.contains("open");
  if (menuElement) {
    menuElement.setAttribute("aria-label", translate(menuIsOpen ? "menuClose" : "menuOpen"));
  }

  const activeReviewGroup = Array.from(document.querySelectorAll(".review-group")).findIndex(
    (group) => !group.hidden
  );
  const pageIndicator = document.getElementById("reviewPageIndicator");
  if (pageIndicator && activeReviewGroup >= 0) {
    const start = activeReviewGroup * 3 + 1;
    pageIndicator.textContent = translate("reviewsRange", {
      start,
      end: Math.min(start + 2, 9),
      total: 9
    });
  }

  const pauseButton = document.getElementById("reviewsPause");
  if (pauseButton) {
    const isPaused = pauseButton.getAttribute("aria-pressed") === "true";
    pauseButton.textContent = translate(isPaused ? "resumeButton" : "pauseButton");
    pauseButton.setAttribute(
      "aria-label",
      translate(isPaused ? "resumeReviews" : "pauseReviews")
    );
  }

  const formStatus = document.getElementById("formStatus");
  if (formStatus && formStatusKey) {
    formStatus.textContent = translate(formStatusKey);
  }
}

languageSelect.addEventListener("change", () => {
  updateLanguage(languageSelect.value);
});

const browserLanguage = navigator.language.split("-")[0].toLowerCase();
updateLanguage(
  Object.prototype.hasOwnProperty.call(translations, browserLanguage) ? browserLanguage : "en"
);

// 1. Header gets a dark background after scrolling a little
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

// 2. Mobile menu (hamburger button)
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", translate(isOpen ? "menuClose" : "menuOpen"));
});

// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", translate("menuOpen"));
  });
});

// 3. Fade-in animation when elements scroll into view
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el, i) => {
  // small delay so cards in a row appear one after another
  el.style.transitionDelay = `${(i % 3) * 0.1}s`;
  revealObserver.observe(el);
});

// 4. Subtle 3D tilt for the hero showcase and service cards
const tiltTargets = document.querySelectorAll("[data-tilt]");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (finePointer.matches && !prefersReducedMotion.matches) {
  tiltTargets.forEach((element) => {
    element.classList.add("tilt-ready");

    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const maxTilt = element.classList.contains("hero-showcase") ? 8 : 5;

      element.style.setProperty("--tilt-x", `${(0.5 - y) * maxTilt}deg`);
      element.style.setProperty("--tilt-y", `${(x - 0.5) * maxTilt}deg`);
      element.style.setProperty("--pointer-x", `${x * 100}%`);
      element.style.setProperty("--pointer-y", `${y * 100}%`);
    });

    element.addEventListener("pointerleave", () => {
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
      element.style.removeProperty("--pointer-x");
      element.style.removeProperty("--pointer-y");
    });
  });
}

// 4. Customer reviews carousel
const reviewsCarousel = document.getElementById("reviewsCarousel");
const reviewGroups = Array.from(document.querySelectorAll(".review-group"));

if (reviewsCarousel && reviewGroups.length > 1) {
  const previousButton = document.getElementById("reviewsPrevious");
  const nextButton = document.getElementById("reviewsNext");
  const pauseButton = document.getElementById("reviewsPause");
  const pageIndicator = document.getElementById("reviewPageIndicator");
  const announcement = document.getElementById("reviewsAnnouncement");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentGroup = 0;
  let isPaused = prefersReducedMotion.matches;
  let isCarouselVisible = false;
  let rotationTimer;

  function showReviewGroup(index, announceChange = false) {
    currentGroup = (index + reviewGroups.length) % reviewGroups.length;
    reviewGroups.forEach((group, groupIndex) => {
      group.hidden = groupIndex !== currentGroup;
    });

    const firstReview = currentGroup * 3 + 1;
    const lastReview = Math.min(firstReview + 2, reviewGroups.length * 3);
    const pageText = translate("reviewsRange", {
      start: firstReview,
      end: lastReview,
      total: reviewGroups.length * 3
    });
    pageIndicator.textContent = pageText;

    if (announceChange) {
      announcement.textContent = pageText;
    }
  }

  function stopRotation() {
    window.clearInterval(rotationTimer);
    rotationTimer = undefined;
  }

  function startRotation() {
    stopRotation();

    if (
      isPaused ||
      prefersReducedMotion.matches ||
      !isCarouselVisible ||
      document.hidden ||
      reviewsCarousel.matches(":hover") ||
      reviewsCarousel.contains(document.activeElement)
    ) {
      return;
    }

    rotationTimer = window.setInterval(() => {
      showReviewGroup(currentGroup + 1);
    }, 7000);
  }

  function updatePauseButton() {
    pauseButton.textContent = translate(isPaused ? "resumeButton" : "pauseButton");
    pauseButton.setAttribute("aria-pressed", String(isPaused));
    pauseButton.setAttribute(
      "aria-label",
      translate(isPaused ? "resumeReviews" : "pauseReviews")
    );
  }

  previousButton.addEventListener("click", () => {
    showReviewGroup(currentGroup - 1, true);
    startRotation();
  });

  nextButton.addEventListener("click", () => {
    showReviewGroup(currentGroup + 1, true);
    startRotation();
  });

  pauseButton.addEventListener("click", () => {
    isPaused = !isPaused;
    updatePauseButton();
    startRotation();
  });

  reviewsCarousel.addEventListener("mouseenter", stopRotation);
  reviewsCarousel.addEventListener("mouseleave", startRotation);
  reviewsCarousel.addEventListener("focusin", stopRotation);
  reviewsCarousel.addEventListener("focusout", () => {
    window.setTimeout(startRotation, 0);
  });
  document.addEventListener("visibilitychange", startRotation);
  const reviewsObserver = new IntersectionObserver(([entry]) => {
    isCarouselVisible = entry.isIntersecting;
    if (isCarouselVisible) {
      startRotation();
    } else {
      stopRotation();
    }
  });
  reviewsObserver.observe(reviewsCarousel);

  prefersReducedMotion.addEventListener("change", () => {
    if (prefersReducedMotion.matches) {
      isPaused = true;
    }
    updatePauseButton();
    startRotation();
  });

  updatePauseButton();
  startRotation();
}

// 5. Highlight the menu link of the section currently on screen
const sections = document.querySelectorAll("main section");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.querySelectorAll("a").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));

// 6. Counting numbers in the hero (0 → 1200 etc.)
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const duration = 1800; // milliseconds
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // slows down at the end
    el.textContent = (target * eased).toFixed(decimals) + (progress === 1 && decimals === 0 ? "+" : "");
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

document.querySelectorAll("[data-count]").forEach(countUp);

// 7. Contact form — checks the fields (demo only, nothing is sent)
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the browser from reloading the page

  const name = form.elements.name;
  const email = form.elements.email;
  const nameMissing = name.value.trim() === "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

  name.classList.toggle("invalid", nameMissing);
  email.classList.toggle("invalid", !emailOk);
  name.setAttribute("aria-invalid", String(nameMissing));
  email.setAttribute("aria-invalid", String(!emailOk));

  if (nameMissing || !emailOk) {
    formStatusKey = "formError";
    statusText.textContent = translate(formStatusKey);
    statusText.className = "form-status error";
    return;
  }

  formStatusKey = "formSuccess";
  statusText.textContent = translate(formStatusKey);
  statusText.className = "form-status success";
  form.reset();
});

// 8. Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
