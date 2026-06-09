// ====================================================================
// PRACTICE QUESTION 5: Multilevel Inheritance, Method Overriding,
//                       super keyword, Dynamic Method Dispatch
// ====================================================================
// Difficulty: ★★★★★
//
// Topics Tested:
//   - Multilevel inheritance (3-level hierarchy)
//   - super() constructor chaining
//   - Method overriding
//   - super.method() to call parent's version
//   - Dynamic method dispatch (polymorphism)
//   - Access control (private fields with getters)
//
// TASK:
//   Write THREE Java classes:
//     - "Vehicle" in Vehicle.java
//     - "Car" in Car.java (extends Vehicle)
//     - "ElectricCar" in ElectricCar.java (extends Car)
//
//   so that if we run the main method in TestP5, it gives:
//
//   Test #01 Passed.
//   Test #02 Passed.
//   ... (through Test #10)
//
// You CANNOT change any code in this file.
// ====================================================================

public class TestP5 {

    static int testCounter = 1;

    static void tester(boolean b) {
        String status = "Failed";
        if (b)
            status = "Passed";
        System.out.printf("Test #%02d %s.%n", testCounter++, status);
    }

    public static void main(String[] args) {
        // Test 1: Vehicle constructor and getInfo()
        Vehicle v = new Vehicle("Toyota", 2020);
        tester(v.getBrand().equals("Toyota") && v.getYear() == 2020);

        // Test 2: Vehicle describe() returns "Vehicle: <brand>"
        tester(v.describe().equals("Vehicle: Toyota"));

        // Test 3: Car constructor and fields
        Car car = new Car("Honda", 2022, 4);
        tester(car.getBrand().equals("Honda") && car.getYear() == 2022 && car.doors == 4);

        // Test 4: Car overrides describe() -> "Car: <brand> (<doors> doors)"
        tester(car.describe().equals("Car: Honda (4 doors)"));

        // Test 5: Car has fuelCost(double km) -> km * 0.1 * doors
        tester(car.fuelCost(100.0) == 40.0 && car.fuelCost(50.0) == 20.0);

        // Test 6: ElectricCar constructor and fields
        ElectricCar ec = new ElectricCar("Tesla", 2024, 4, 75.0);
        tester(ec.getBrand().equals("Tesla") && ec.doors == 4 && ec.battery == 75.0);

        // Test 7: ElectricCar overrides describe() -> "EV: <brand> [<battery>kWh]"
        tester(ec.describe().equals("EV: Tesla [75.0kWh]"));

        // Test 8: ElectricCar overrides fuelCost(double km) -> km * 0.05 * (battery / 100)
        tester(ec.fuelCost(200.0) == 7.5 && ec.fuelCost(100.0) == 3.75);

        // Test 9: Dynamic dispatch - Vehicle reference pointing to subclass objects
        Vehicle ref = car;
        tester(ref.describe().equals("Car: Honda (4 doors)"));
        ref = ec;
        tester(ref.describe().equals("EV: Tesla [75.0kWh]"));

        // Test 10: ElectricCar fullDescribe() uses super.describe() + own info
        // returns "Car: Tesla (4 doors) | EV: Tesla [75.0kWh]"
        tester(ec.fullDescribe().equals("Car: Tesla (4 doors) | EV: Tesla [75.0kWh]"));
    }
}
