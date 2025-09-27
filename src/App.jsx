import Banner from "./Banner/Banner"
import NavBar from "./NavBar/NavBar"
import TicketGet from '../public/ticketData.json'
import { Suspense } from "react";
import TicketLoad from "./Tickets/TicketLoad/TicketLoad";
import Footer from "./Footer/Footer";


function App() {
  const ticket = fetch("ticketData.json")
    .then(res => res.json());

  return (
    <>
      {/* nav bar */}
      <NavBar></NavBar>
      {/* Banner */}
      <Banner></Banner>
      {/* Ticket load */}
      <Suspense fallback={"Waiting for ticket data......."}>
        <TicketLoad ticket={ticket} ></TicketLoad>
      </Suspense>

      {/* Footer */}
      <Footer></Footer>
    </>
  )
}

export default App
