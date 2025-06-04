'use client';

import BookingFormDesktop from './Desktop';
import BookingFormMobile from './Mobile';

function BookingForm() {
  return (
    <>
      <div className="hidden xss:block">
        <BookingFormDesktop />
      </div>
      <div className="block xss:hidden">
        <BookingFormMobile />
      </div>
    </>
  );
}

export default BookingForm;
