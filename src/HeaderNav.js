import React from 'react';
import './styles/style2.css'
import './styles/imgs/graph2.png'

export const HeaderNav = () => {
  return (
    <header>
      <nav className="navbar navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <h1>
            <a className="navbar-brand" href="index.html">About Us</a>
          </h1>
          <button className="navbar-toggler" id="top-level-navbar" type="button" data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-labelledby="top-level-navbar">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="offcanvas offcanvas-end text-bg-dark" tabIndex="-1" id="offcanvasDarkNavbar"
            aria-labelledby="offcanvasDarkNavbarLabel">
            <div className="offcanvas-header">
              <h2 className="offcanvas-title" id="offcanvasDarkNavbarLabel">Reporting History</h2>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas"
                aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              <form className="d-flex mt-3" role="search">
                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                <select className="form-select me-2" type="sort-order" placeholder="Sort" aria-label="Sort">
                  <option value="">Sort</option>
                  <option value="new -> old ">Date: Descending</option>
                  <option value="old -> new">Date: Ascending</option>
                </select>
                <button className="btn btn-success" type="submit">Search</button>
              </form>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
