package gold.testing.backend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table (name = "Users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int userId;
    private String userName;
    private String password;

    //Constructor
    public User(){

    }
    public User(int UserId,String UserName,String password){
        this.userId = UserId;
        this.userName = UserName;
        this.password = password;
    }

    //Setter
    public void setUserName(String UserName){
        this.userName = UserName;
    }

    public void setPassword(String password){
        this.password = password;
    }

    

    //Getter

    public String getUserName(){
        return userName;
    }

    public int  getUserId(){
        return userId;
    }
    public String getPassword(){
        return password;
    }
}
