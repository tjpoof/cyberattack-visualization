import React from 'react';
import { useState } from 'react';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';

let reportButtons = [];



export function addToStack(newReport) {
  // add a button to stack, storing the checkedState inside
  reportButtons.push(newReport);
}

export const HeaderNav = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => {
    setShow(false);
    setReportButtonsArr([...reportButtons]);
  }
  const handleShow = () => setShow(true);

  const [reportButtonsArr, setReportButtonsArr] = useState(reportButtons);

  function handleSortingChange(e) {
    if (e.target.value === 'ascending') {
      setReportButtonsArr([...reportButtons]);
    } else if (e.target.value === 'descending') {
      const reversedButtons = [...reportButtons].reverse();
      setReportButtonsArr(reversedButtons);
    }
    
  }

  function handleUpdateButton(e) {
    e.preventDefault();
    setReportButtonsArr(reportButtons);
  }


  return (
    <header>
      <nav className="navbar navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img width="45" alt="" class="d-inline-block align-middle mr-2 argo" />
            <span class="font-weight-bold">About Us</span>
          </a>

          <btn className="navbar-toggler" id="top-level-navbar" type="button" onClick={handleShow} data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-labelledby="top-level-navbar">
            <span className="navbar-toggler-icon"></span>
          </btn>

          <Offcanvas show={show} onHide={handleClose} placement='end' className="offcanvas offcanvas-end text-bg-dark" tabIndex="-1" id="offcanvasDarkNavbar"
            aria-labelledby="offcanvasDarkNavbarLabel">
            <Offcanvas.Header className="offcanvas-header">
              <Offcanvas.Title className="offcanvas-title" id="offcanvasDarkNavbarLabel">Reporting History</Offcanvas.Title>
              <closeButton type="button" className="btn-close btn-close-white" onClick={handleClose} data-bs-dismiss="offcanvas"
                aria-label="Close"></closeButton>
            </Offcanvas.Header>
            <Offcanvas.Body className="offcanvas-body">
              <form className="d-flex mt-3" role="search" onSubmit={handleUpdateButton}>
                
                <select className="form-select me-2" type="sort-order" placeholder="Sort" aria-label="Sort" onChange={handleSortingChange}>
                  <option value="">Sort</option>
                  <option value="descending">Date: Descending</option>
                  <option value="ascending">Date: Ascending</option>
                </select>
                <button className="btn btn-success" type="submit">Update</button>
              </form>

              <Stack
                spacing={1}
                divider={<Divider orientation="horizontal" flexItem />}
              >
                {reportButtonsArr}
              </Stack>

            </Offcanvas.Body>
          </Offcanvas>
        </div>
      </nav>
    </header>
  );
};
