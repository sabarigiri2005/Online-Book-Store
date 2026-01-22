import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a 2-digit number: ");
        int num = sc.nextInt();

        if (num < 10 || num > 99) {
            System.out.println("Please enter a valid 2-digit number.");
            return;
        }

        int lastDigit = num % 10;  
        int firstDigit = num / 10; 

        System.out.println("Reverse order: " + lastDigit + " " + firstDigit);
    }
}
