import * as z from 'zod';

export const PersonalSchema = z.object({
   fullname: z.string({ required_error: "Full Name is required." }).min(3, { message: "Full Name must be at least 3 characters long." }),
   dateOfBirth: z.date({ required_error: "Date of Birth is required." }),
   address: z.string({ required_error: "Address is required." }).min(3, { message: "Address must be at least 3 characters long." }),
   city: z.string({ required_error: "City is required." }).min(1, { message: "City must be at least 3 characters long." }),
   postalcode: z.string({ required_error: "Postal Code is required." }).min(1, { message: "Postal Code must be at least 3 characters long." }),
   country: z.string({ required_error: "Country is required." }),
   phonenumber: z.string({ message: "Please enter a valid phone number." }).length(10, { message: "Phone Number must be 10 digits." })
});

export type Personal = z.infer<typeof PersonalSchema>;