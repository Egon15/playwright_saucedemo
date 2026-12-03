export type Gender = "Male" | "Female" | "Other";
export type Hobby = "Sports" | "Reading" | "Music";

export interface DateOfBirth {
  day: number;
  month:
    | "January"
    | "February"
    | "March"
    | "April"
    | "May"
    | "June"
    | "July"
    | "August"
    | "September"
    | "October"
    | "November"
    | "December";
  year: string;
}

export interface StudentFormData {
  firstName: string;
  lastName: string;
  email: string;
  gender: Gender;
  mobile: string;
  dateOfBirth: DateOfBirth;
  subjects: string[];
  hobbies: Hobby[];
  picture: {
    name: string;
    mimeType: string;
    buffer: Uint8Array;
  };
  currentAddress: string;
  state: string;
  city: string;
}

/**
 * Valid 1x1 transparent PNG buffer so file upload tests run
 * reliably without requiring external binary assets on disk.
 */
const SAMPLE_PNG_BUFFER = Uint8Array.from(
  atob(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  ),
  (character) => character.charCodeAt(0),
);

export const PRIMARY_STUDENT: StudentFormData = {
  firstName: "Aarav",
  lastName: "Sharma",
  email: "aarav.sharma@example.com",
  gender: "Male",
  mobile: "9876543210",
  dateOfBirth: {
    day: 15,
    month: "May",
    year: "1995",
  },
  subjects: ["Maths", "Physics"],
  hobbies: ["Sports", "Reading"],
  picture: {
    name: "aarav-avatar.png",
    mimeType: "image/png",
    buffer: SAMPLE_PNG_BUFFER,
  },
  currentAddress: "42 Tech Park Avenue, Pune, Maharashtra 411057",
  state: "NCR",
  city: "Delhi",
};

export const DATA_DRIVEN_STUDENTS: StudentFormData[] = [
  PRIMARY_STUDENT,
  {
    firstName: "Meera",
    lastName: "Iyer",
    email: "meera.iyer@example.com",
    gender: "Female",
    mobile: "9123456789",
    dateOfBirth: {
      day: 8,
      month: "November",
      year: "1998",
    },
    subjects: ["Computer Science", "English"],
    hobbies: ["Music"],
    picture: {
      name: "meera-profile.png",
      mimeType: "image/png",
      buffer: SAMPLE_PNG_BUFFER,
    },
    currentAddress: "108 MG Road, Bengaluru, Karnataka 560001",
    state: "Rajasthan",
    city: "Jaipur",
  },
];

export function formatExpectedDob(dob: DateOfBirth): string {
  const paddedDay = String(dob.day).padStart(2, "0");
  return `${paddedDay} ${dob.month},${dob.year}`;
}
