class Vehicle {
    public void start() {
        IO.println("Vehicle starting...");
    }
}

class Car extends Vehicle {
    public void start() {
        IO.println("Car engine starting...");
    }
    public void honk() {
        IO.println("Car honking!");
    }
}

class Motorcycle extends Vehicle {
    public void start() {
        IO.println("Motorcycle engine starting...");
    }
}

class Test {
    public static void main(String[] args) {
        Vehicle v = new Vehicle();
        Car c = (Car) v;
        c.honk();
    }
}