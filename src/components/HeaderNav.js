import React from 'react';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
{/*
import { Link } from 'react-router-dom';
*/}
export const HeaderNav = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <header>
      <nav className="navbar navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <h1>
            <a className="navbar-brand" href="./index.html">About Us</a>
            {/*
            <Link to={"./AboutUs.js"}> About US</Link>
            */}
          </h1>

          <Button className="navbar-toggler" id="top-level-navbar" type="button" onClick={handleShow} data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-labelledby="top-level-navbar">
            <span className="navbar-toggler-icon"></span>
          </Button>

          <Offcanvas show={show} onHide={handleClose} placement='end' className="offcanvas offcanvas-end text-bg-dark" tabIndex="-1" id="offcanvasDarkNavbar"
            aria-labelledby="offcanvasDarkNavbarLabel">
            <Offcanvas.Header className="offcanvas-header">
              <Offcanvas.Title className="offcanvas-title" id="offcanvasDarkNavbarLabel">Reporting History</Offcanvas.Title>
              <closeButton type="button" className="btn-close btn-close-white" onClick={handleClose} data-bs-dismiss="offcanvas"
                aria-label="Close"></closeButton>
            </Offcanvas.Header>
            <Offcanvas.Body className="offcanvas-body">
              <form className="d-flex mt-3" role="search">
                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                <select className="form-select me-2" type="sort-order" placeholder="Sort" aria-label="Sort">
                  <option value="">Sort</option>
                  <option value="new -> old ">Date: Descending</option>
                  <option value="old -> new">Date: Ascending</option>
                </select>
                <button className="btn btn-success" type="submit">Search</button>
              </form>
            </Offcanvas.Body>
          </Offcanvas>
        </div>
      </nav>
    </header>
  );
};
