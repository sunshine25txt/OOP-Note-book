class Vehicle {
    private String brand;
    private int year;

    Vehicle(String brand, int year) {
        this.brand = brand;
        this.year = year;
    }

    String getBrand() { return brand; }
    int getYear() { return year; }

    String describe() {
        return "Vehicle: " + brand;
    }
}

class Car extends Vehicle {
    int doors;

    Car(String brand, int year, int doors) {
        super(brand, year);
        this.doors = doors;
    }

    String describe() {
        return "Car: " + getBrand() + " (" + doors + " doors)";
    }

    double fuelCost(double km) {
        return km * 0.1 * doors;
    }
}

class ElectricCar extends Car {
    double battery;

    ElectricCar(String brand, int year, int doors, double battery) {
        super(brand, year, doors);
        this.battery = battery;
    }

    String describe() {
        return "EV: " + getBrand() + " [" + battery + "kWh]";
    }

    double fuelCost(double km) {
        return km * 0.05 * (battery / 100.0);
    }

    String fullDescribe() {
        return super.describe() + " | " + describe();
    }
}