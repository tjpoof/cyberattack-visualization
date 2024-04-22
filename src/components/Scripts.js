import React from 'react';

export function Scripts() {
  return (
    <>
      {/* Scripts */}
      <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
      <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.6/dist/umd/popper.min.js"></script>
      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.min.js"></script>
      <script src="//cdn.jsdelivr.net/npm/bootstrap-datepicker/dist/js/bootstrap-datepicker.min.js"></script>
      <script src="https://kit.fontawesome.com/a1b81c6787.js" crossorigin="anonymous"></script>


      <script>
        {`
          // Date Range Picker
          $('#start-range', '#end-range').datepicker({
            format: 'mm-dd-yyyy',
            autoclose: true
          });
        `}
      </script>
    </>
  );
};

export default Scripts;
