import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";
import { APP_NAME, BASE_URL, contactInfo } from "@/lib/config";
import { FaqSection } from "@/components/FaqSection";
import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import MovingForm from "@/components/movingForm";

const { phone } = contactInfo;
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

export const metadata: Metadata = {
    title: `Long Distance Movers Calgary | Small & Full Loads ${APP_NAME}`,
    description: "Plan your long-distance move from Calgary with Shiftrix. Explore shared-load, dedicated and full-service moving options across Canada. Get a free quote.",
    keywords: ["long distance movers", "best long distance movers", "affordable long distance movers", "top long distance movers", "moving companies long distance movers", "long distance movers for small loads", "full service long distance movers", "long distance movers and packers", "budget long distance movers", "one way long distance movers", "most reliable long distance movers"],
    alternates: {
        canonical: `${BASE_URL}/services/long-distance-movers`,
    },
    openGraph: {
      title: `Long Distance Movers Calgary | Small & Full Loads ${APP_NAME}`,
      description: "Plan your long-distance move from Calgary with Shiftrix. Explore shared-load, dedicated and full-service moving options across Canada. Get a free quote.",
      url: `${BASE_URL}/services/long-distance-movers`,
      siteName: `${APP_NAME}`,
      images: [
        {
          url: `${BASE_URL}/long-distance-movers.jpg`,
          width: 1200,
          height: 630,
          alt: "best long distance movers",
        },
      ],
      locale: "en-CA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Long Distance Movers Calgary | Small & Full Loads ${APP_NAME}`,
      description: "Plan your long-distance move from Calgary with Shiftrix. Explore shared-load, dedicated and full-service moving options across Canada. Get a free quote.",
      images: [`${BASE_URL}/long-distance-movers.jpg`],
    },    
};

const faqItems = [
    {
        title: "Does Shiftrix transfer shipments to another truck in between?",
        content: "No way. If your belongings are almost a full truck. Your shipment will move only in a Shiftrix-owned or -leased truck from source to destination. <br/>Only if you hire Shiftrix's shared moving service and your belongings are fewer than a truckload. But rarely, and in urgent cases, your shipment can be transferred to another truck with your approval only.",
    },
    {
        title: "How much does it cost to book a long-distance mover in Calgary?",
        content: "Approximately $2000 initial cost. Then the add-on cost varies based on distance, weight, services and moving company. Hiring a shared long-distance moving service can be affordable for a small load. <br/> The average expense to hire a long-distance mover is between $3,000 and $5,000, but the cost may be higher based on the size of your belongings and service requirements.",
    },
    {
        title: "How can Calgary homeowners move their household items hassle-free across Canada?",
        content: "If you are moving a whole home, think and make a plan early. Create your own checklist that may include inventory calculation, budget, hiring a moving crew, starting decluttering, documentation, etc. <br/> Ensure that tasks are completed before moving day—they must be done. <br/> If you are moving a single or a few items, a shared moving service that includes packing, loading, and transport can be affordable. <br/> Last and most importantly, hire the trusted long-distance mover.",
    },
    {
        title: "What should I look for when hiring a long-distance mover in Calgary?",
        content: "First, confirm whether the company hauls your shipment itself or acts as a moving broker. Hiring a direct carrier—such as Shiftrix—keeps accountability in one place and avoids extra broker markups. <br/> Ask about their regular long-distance routes and the add-on services you need, including packing, loading, transport, and reassembly at your new home. Finally, get a detailed written estimate based on your inventory that clearly lists what is included, such as packing materials, transit, and coverage options.",
    },
];

const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebPage",
            "@id": `${BASE_URL}/services/long-distance-movers/#webpage`,
            "url": `${BASE_URL}/services/long-distance-movers`,
            "name": `Calgary Long-distance Moving Company`,
            "description": "Trust Shiftrix — we're experienced, professional and affordable. In Calgary, our team of long-distance movers can help you pack, load, and move—whether it's a small package, an entire home, or a business.",
            "isPartOf": {
              "@id": `${BASE_URL}/#website`
            },
            "about": {
              "@id": `${BASE_URL}/#business`
            },
            "mainEntity": {
              "@id": `${BASE_URL}/services/long-distance-movers/#service`
            },
            "breadcrumb": {
              "@id": `${BASE_URL}/services/long-distance-movers/#breadcrumb`
            },
            "hasPart": {
              "@id": `${BASE_URL}/services/long-distance-movers/#faq`
            },
            "inLanguage": "en-CA"
        },
        {
            "@type": "Service",
            "@id": `${BASE_URL}/services/long-distance-movers/#service`,
            "name": `Long Distance Movers Calgary | Small & Full Loads ${APP_NAME}`,
            "serviceType": "Long-distance Moving",
            "description": "Plan your long-distance move from Calgary with Shiftrix. Explore shared-load, dedicated and full-service moving options across Canada. Get a free quote.",
            "url": `${BASE_URL}/services/long-distance-movers`,
            "provider": {
              "@id": `${BASE_URL}/#business`
            },
            "areaServed": {
              "@type": "City",
              "name": "Calgary",
              "containedInPlace": {
                "@type": "AdministrativeArea",
                "name": "Alberta"
              }
            },
            "category": "Long-distance Moving",
            "mainEntityOfPage": {
              "@id": `${BASE_URL}/services/long-distance-movers/#webpage`
            }
        },
        {
            "@type": "BreadcrumbList",
            "@id": `${BASE_URL}/services/long-distance-movers/#breadcrumb`,
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": `${BASE_URL}`
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": `${BASE_URL}/services`
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Long-distance Movers",
                "item": `${BASE_URL}/services/long-distance-movers`
              }
            ]
        },
        {
            "@type": "FAQPage",
            "@id": `${BASE_URL}/services/long-distance-movers/#faq`,
            "mainEntity": faqItems.map((item) => ({
              "@type": "Question",
              "name": item.title,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": item.content
              }
            }))
        }
    ]
};

export default function LongDistanceMoversPage() {
  return (
    <>
    {/* Schema Markup */}
    <Script id="long-distance-movers-schema" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}/>

    <PageHeader
      eyebrow={{ from: "Calgary", to: "Across Canada" }}
      heading="Long Distance Mover You Can Trust In Calgary"
      paragraphs={[
        "Whether you move a whole home or a business, or its part, out of Calgary. But managing the timelines, logistics, packing, and coordination across destinations becomes crucial. Why it matters to you to move with a skilled crew.",
        <>Shiftrix is a <strong className="font-semibold text-gray-900">professional long-distance mover</strong> trusted by Calgary residents and businesses for full-service support, clear communication, transparent fees, and dependable delivery.</>,
        "From Calgary to anywhere in Canada, our team handles your packing with care, loads your belongings securely, and transports them safely.",
        <>Choose <strong className="font-semibold text-gray-900">Shiftrix</strong> and stay hassle-free.</>,
      ]}
      cta={{
        href: `${BASE_URL}/contact-us`,
        label: "Get a free quote",
        ariaLabel: "Get a Free Quote residential movers",
      }}
      image={{
        src: "/long-distance-movers.jpg",
        alt: "Long distance movers loading a truck in Calgary",
        width: 720,
        height: 560,
      }}
    />

    <section className="py-10 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                {/* Left Image */}
                <div className="relative">
                    <Image src="/long-distance-movers-1.jpg" alt="Calgary long distance mover" width={600} height={400} className="w-full h-full rounded-xl shadow-md object-cover"/>
                </div>

                {/* Right Content */}
                <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold">Why We’re the Trusted Long-Distance Movers in Calgary.</h2>
                    <p>It is more than just delivering the boxes.  Our team makes a plan with demands, ensuring that the protection is high, and stays in touch for clear communication. At every step of the move, Calgarians feel how we are treating their belongings.</p>

                    <p>We share every update from pickup to delivery, so the move stays predictable. </p>

                    <p>Shiftrix's crew is known for professional packing, disassembly, reassembly, and secure loading for the miles ahead. </p>

                    <p>A clean estimate and clear timelines maintain trust throughout the journey; we do that.</p>

                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <p>Trained Crews: Our team is fully prepared for long routes, handling each item with care from pickup to delivery.</p>
                    </div>

                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <p>Hassle-Free Throughout Moving: Our full-service includes disassembling, wrapping, protecting, loading, and reassembling your belongings, so setup at your new home is simple.</p>
                    </div>

                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <p>Ensuring Protection for Every Item: We pad, wrap, and secure everything professionally—for peace of mind throughout the journey.</p>
                    </div>

                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <p>Load Plans: We size the vehicle correctly, stack smartly, and unload carefully to help avoid delays and extra costs on long hauls.</p>
                    </div>
                    
                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <p>Packing Options: We choose the supply materials and methods that fit your move.</p>
                    </div>

                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <p>Scheduling That's Convenient for You: When availability allows, we accommodate tight windows and keep you updated at every step.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section className="relative py-10 md:py-20">
        <div className="container mx-auto px-4 space-y-18">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                {/* left Content */}
                <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold">Long-Distance Moving Options for Your Budget and Schedule</h2>
                    <p>When you choose Shiftrix, look at these options. We make it affordable and convenient for you.</p>

                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <div>
                            <h3 className="font-semibold">Shared-Load Moving for Small Loads</h3>
                            <p>A cost-effective option for smaller long-distance moves, where you share truck space and transportation costs.</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <div>
                            <h3 className="font-semibold">Dedicated Long-Distance Moving</h3>
                            <p>When you reserve an entire truck for your belongings only. Find greater control over pickup schedules, transportation arrangements, and delivery timelines throughout the move.</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <div>
                            <h3 className="font-semibold">Full-Service Long-Distance Moving</h3>
                            <p>This service simplifies long-distance moving for households and businesses, with our skilled team handling disassembly, packing, loading, transportation, unloading, and reassembly.</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-4 px-3 py-4 bg-white rounded-xl shadow hover:shadow-md transition">
                        <div className="w-2 h-2 min-w-2 min-h-2 bg-blue-600 mt-2 rounded-sm"></div>
                        <div>
                            <h3 className="font-semibold">Partial Load Long-Distance Moving</h3>
                            <p>Moving a few pieces of furniture, appliances or boxes rather than a whole household? Partial-load moving lets you pay for the truck space as much as you need.</p>
                        </div>
                    </div>

                </div>
                {/* right Image */}
                <div className="relative">
                    <Image src="/long-distance-movers-2.jpg" alt="Trusted long-distance mover calgary" width={600} height={400} className="w-full h-full rounded-xl shadow-md object-cover"/>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                {/* left Image */}
                <div className="order-2 md:order-1 flex-1">
                    <Image src="/alberta-pickup-areas-map.webp" alt="Map of Shiftrix pickup areas in Alberta." width={600} height={400} className="w-full h-full object-center rounded-xl shadow-md object-cover"/>
                </div>
                {/* right Content */}
                <div className="order-1 md:order-2 flex-1 space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold">The Key Routes We Cover from Calgary</h2>
                    <p><b>Swiftly, speedily, and affordably,</b></p>
                    <p>Planning an interprovincial move. We build a moving plan around your destination, pickup location, load size, schedule and budget.</p>
                    <p>No Way! Moving shouldn’t be a hassle—do it the smart way with Trusted Movers!</p>

                    <p><b>Pick Up Area:</b></p>
                    <ul className="flex flex-wrap gap-1">
                        <li className="bg-gray-100 rounded-md px-2 py-1">Calgary</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Airdrie</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Chestermere</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Strathmore</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Okotoks</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Cochrane</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Red Deer</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Lethbridge</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Edmonton</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Medicine Hat</li>
                    </ul>

                    <p><b>Delivery Area:</b></p>
                    <ul className="flex flex-wrap gap-1">
                        <li className="bg-gray-100 rounded-md px-2 py-1">Edmonton</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Toronto</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Vancouver</li>
                        <li className="bg-gray-100 rounded-md px-2 py-1">Winnipeg</li>
                    </ul>  
                </div>
            </div>
        </div>
    </section>

    <section className="py-10 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
            <div className="text-center space-y-3 mb-12">
                <h2 className="text-2xl md:text-3xl font-bold">Calgaryian Rely on Us for Moving Long Distance </h2>
                <p>Whether it is a move to a nearby city or an interprovincial move, we make our comprehensive services convenient and affordable for individuals, families, and businesses. </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Item 1 */}
                <div className="bg-gray-100 border border-gray-200 hover:border-indigo-200 rounded-2xl shadow p-6 sm:p-8 md:p-10 lg:p-12 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-3">
                    <h3 className="text-xl font-semibold">Local and Full-Service Operation</h3>
                    <p>Our local crew offers everything you need, whether moving, packing, disassembling, loading, or more. If availability allows, we provide same-day long-distance moving service at no extra fee.</p>
                </div>

                {/* Item 2 */}
                <div className="bg-gray-100 border border-gray-200 hover:border-indigo-200 rounded-2xl shadow p-6 sm:p-8 md:p-10 lg:p-12 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-3">
                    <h3 className="text-xl font-semibold">Transparent Pricing</h3>
                    <p>Clear, upfront estimates tailored to your inventory and route so you can plan confidently, with no surprise charges once finalized.​</p>
                </div>

                {/* Item 3 */}
                <div className="bg-gray-100 border border-gray-200 hover:border-indigo-200 rounded-2xl shadow p-6 sm:p-8 md:p-10 lg:p-12 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-3">
                    <h3 className="text-xl font-semibold">Flexible Options for Small and Large Loads</h3>
                    <p>For a few items to full household relocations, our long-distance moving service covers you. Pay only for the space your belongings have covered.</p>
                </div>

                {/* Item 4 */}
                <div className="bg-gray-100 border border-gray-200 hover:border-indigo-200 rounded-2xl shadow p-6 sm:p-8 md:p-10 lg:p-12 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-3">
                    <h3 className="text-xl font-semibold">Reliable scheduling</h3>
                    <p>Our team follows the timelines and ensures the delivery within the deadline. And share updates to make the move process more predictable so that you can schedule your things as planned at the new location.</p>
                </div>
            </div>
        </div>
    </section>

    <section id="quote" className="scroll-mt-24 py-10 md:py-20">
        <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-2xl dark-sec bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-700 text-white shadow-xl">
                <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-6 sm:p-8 md:p-10 lg:p-12 items-center">
                    {/* left Content */}
                    <div className="space-y-6 max-w-xl">
                        <div className="space-y-3 text-white">
                            <p className="text-sm font-semibold text-indigo-200 uppercase">Free long-distance quote</p>
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">Get a Free and No-Obligation Quote</h2>
                            <p>Move with a clear, guaranteed price instead of an estimate. Send us the details, and we will reach out to you soon, usually within one hour.</p>
                        </div>

                        <ul className="space-y-3">
                            {[
                                "Final price sealed in writing with details before you okay.",
                                "Calgary Long Distance Movers are willing to talk it through.",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-3 text-indigo-50">
                                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span className="leading-snug">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <Link href={phoneHref} aria-label="Call Shiftrix for a long-distance moving quote" className="inline-flex items-center gap-3 rounded-md border border-white/25 bg-white/10 px-4 py-3 backdrop-blur-sm transition hover:bg-white/15">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-indigo-400 text-white">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                                </svg>
                            </span>
                            <span className="flex flex-col text-left">
                                <span className="text-xs text-indigo-200">Prefer to talk?</span>
                                <span className="text-sm font-semibold tracking-wide">+1 (403) 472-9110</span>
                            </span>
                        </Link>
                    </div>
                    
                    {/* right Content */}
                    <div className="w-full lg:max-w-md lg:ml-auto">
                        <div className="rounded-xl bg-white text-slate-900 shadow-2xl px-5 py-6 sm:px-6 sm:py-7">
                            <div className="mb-5 space-y-1">
                                <h3 className="text-xl font-bold leading-tight">Request your free quote</h3>
                                <p className="text-sm text-slate-600">Quick form. No hidden charges.</p>
                            </div>
                            <MovingForm service="long-distance-movers" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section className="py-10 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
                <div className="relative text-center space-y-3 pb-8">
                    <h2 className="text-2xl md:text-4xl font-bold">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-3">
                    <FaqSection items={faqItems} />
                </div>
            </div>
        </div>
    </section>
    </>
  );
}
