import {bookingURL,reservationsURL} from '../lib/vehicles.js';
export const commonFAQs=[
['How do I book a ride?','Use the existing online booking flow or call live dispatch at (646) 839-9790. A quote or email draft is not a confirmed booking.'],
['Are the displayed hourly rates final?','No. The published hourly rates help you compare vehicles. Taxes, tolls, gratuity, applicable congestion charges and route-specific pricing may change the final cost.'],
['Can I reserve a particular vehicle?','Ask dispatch to confirm the model, date, passenger count and luggage. Specific vehicles and the starlight Escalade are available subject to confirmation.'],
['How does an airport pickup work?','Give dispatch the flight number, terminal or FBO and luggage details. Flight monitoring and meet-and-greet options are described on the airport service pages.'],
['What if I need a child seat?','Request the correct seat type and share the child’s age, weight and height with dispatch. The current dedicated service page lists a fee; confirm the amount and availability.'],
['What is the difference between one-way and hourly travel?','Point-to-point travel is priced by trip. Hourly service is suited to multiple stops or an extended itinerary; specific vehicle minimums may apply.'],
['Where does All Comfort serve?','We are based in Floral Park, New York, serving NYC, Long Island, Westchester, NJ, CT, and select partner markets. Confirm vehicle and rate for trips outside the New York area.'],
['How can I change or ask about a reservation?','Contact dispatch or the official reservation portal for the terms that apply to your booking. Do not rely on the planning estimator to change a reservation.']
];
export default function FAQ({items=commonFAQs,title='Frequently asked questions'}){return <section className="faq-section"><h2>{title}</h2><div className="faq-list">{items.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>}
