export const commonFAQs=[
['How do I book a ride?','Use the online booking flow or call live dispatch at (646) 839-9790. A trip inquiry or email request is not a confirmed booking until dispatch confirms it.'],
['Are the displayed hourly rates final?','No. Published hourly rates help you compare vehicles. Taxes, tolls, gratuity, parking, congestion charges, and route-specific pricing may change the final cost.'],
['Can I reserve a particular vehicle?','Ask dispatch to confirm the model, date, passenger count, and luggage. Specific vehicles, including the starlight Escalade, are available subject to confirmation.'],
['How does an airport pickup work?','Share your flight number, terminal or FBO name, and luggage details. Flight monitoring and optional meet-and-greet arrangements are available; confirm waiting time allowances with dispatch at booking.'],
['What if I need a child seat?','Request rear-facing, forward-facing, or booster seating and share the child’s age, weight, and height. The listed fee is $25 per seat; confirm availability and final cost with dispatch.'],
['What is the difference between one-way and hourly travel?','Point-to-point travel is priced by trip. Hourly service suits multiple stops or an extended itinerary; vehicle minimums apply where listed.'],
['Where does All Comfort serve?','We are based in Floral Park, New York, serving NYC, Long Island, JFK, LGA, EWR, TEB, HPN, ISP, and private FBO pickups. Confirm availability and rates for trips outside the New York area.'],
['How do changes and cancellations work?','Call dispatch at (646) 839-9790 or use the reservations portal as early as possible. Cancellation notice windows and fees depend on the vehicle, trip type, and date confirmed at booking.']
];
export default function FAQ({items=commonFAQs,title='Frequently asked questions'}){return <section className="faq-section"><h2>{title}</h2><div className="faq-list">{items.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>}
