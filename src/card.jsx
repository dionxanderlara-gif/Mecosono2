

    function card() {
            return (
         
            <div className="card">
                   <h1 className="card-title">Booking an Event</h1>
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required />
                <label for="occasion">Occasion:</label>
                <input type="text" id="occasion" name="occasion" required />
                <label for="time">Time:</label>     
                <input type="time" id="time" name="time" required />
                <label for="date">Date:</label>
                <input type="date" id="date" name="date" required />
                <label for="address">Address:</label>
                <input type="text" id="address" name="address" required />
                <label for="email">Email/Phone Number:</label>
                <input type="email" id="email" name="email" required />
                <label for="message">Message/Request:</label>
                <input type="text" id="Message/Request" name="message" />
                <button type="submit">Confirm your Booking</button>
            </div>
            
        )
    }
    export default card