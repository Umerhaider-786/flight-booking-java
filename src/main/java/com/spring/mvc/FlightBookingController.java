package com.spring.mvc;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

//Name: Umer Haider
//Id: 301350936
//Assignment 1: Spring Boot MVC Flight Booking
//Date: 30-Sep-25

@Controller
public class FlightBookingController {

    // Handles POST request for booking a flight form submission
    @RequestMapping(value = "/book-flight", method = RequestMethod.POST)
    public String bookFlight(@ModelAttribute Booking booking, Model model) {
        // Calculate price based on user’s booking details
        double price = calculatePrice(booking.getDepartureCity(),
                                      booking.getDestinationCity(),
                                      booking.getTripType(),
                                      booking.getAdults());

        // Set calculated price inside booking object
        booking.setPrice(price);

        // Add booking object to the model to display in view (show-booking.html)
        model.addAttribute("booking", booking);

        // Return the view name to render
        return "show-booking";
    }

    // Price calculation logic based on cities, trip type, and number of adults
    private double calculatePrice(String departure, String destination, String tripType, int adults) {
        double basePrice = 1200.0; // default base price

        // Toronto → Paris pricing
        if (departure.equals("Toronto") && destination.equals("Paris")) {
            basePrice = tripType.equals("Round-Trip") ? 1950.0 : 1600.0;

        // New York → London pricing
        } else if (departure.equals("New York") && destination.equals("London")) {
            basePrice = tripType.equals("Round-Trip") ? 1500.0 : 1200.0;

        // Default pricing for other routes
        } else {
            basePrice = tripType.equals("Round-Trip") ? 1400.0 : 1100.0;
        }

        // Multiply by number of adults
        return basePrice * adults;
    }
}
