import Banner from "./Banner/Banner"
import React, { useState } from 'react';
import NavBar from "./NavBar/NavBar"
import { Suspense } from "react";
import TicketLoad from "./Tickets/TicketLoad/TicketLoad";
import Footer from "./Footer/Footer";
import { ToastContainer } from 'react-toastify';


const ticket = fetch("ticketData.json")
  .then(res => res.json());
function App() {

  const [countP, setCountP] = useState([]);
  const [countR, setCountR] = useState([]);
  const [availableTicket, setAvailableTicket] = useState([]);
  const [removeTicketData, setRemoveTicketData] = useState({});


  return (
    <>
      {/* nav bar */}
      <NavBar></NavBar>
      {/* Banner */}
      <Banner countP={countP} countR={countR} ></Banner>

      {/* Ticket load */}
      <Suspense fallback={"Waiting for ticket data......."}>
        <TicketLoad countP={countP} setCountP={setCountP} countR={countR} setCountR={setCountR}
          ticket={ticket} availableTicket={availableTicket} setAvailableTicket={setAvailableTicket}
          removeTicketData={removeTicketData} setRemoveTicketData={setRemoveTicketData} ></TicketLoad>
      </Suspense>

      {/* Footer */}
      <Footer></Footer>
      <ToastContainer />

    </>
  )
}

export default App
