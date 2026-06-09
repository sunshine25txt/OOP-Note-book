class Player {
    static int score = 0;
    Player(int p) {
        this.score = p;
    }
    public String toString() {
        return "Player Class";
    }
    int hit(int x) {
        return score += x;
    }
    class Team {
        String info(String s) {
            return s + "Team";
        }
    }
}
public class Game {
    public static void main(String[] args) {
        System.out.print(Player.score);
        Player p = new Player(50);
        System.out.println(" " + p);
        System.out.print(p.score);
        System.out.print(" " + p.hit(10));
        System.out.print(" " + p.hit(25));
        System.out.println(" " + p.hit(5));
        Player.Team t = p.new Team();
        System.out.println(t.info("Warriors"));
        System.out.println(t.info("Legends"));
    }
}