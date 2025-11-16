const jdbcQuestions = [
    {
        question: "What does JDBC stand for?",
        options: [
            "Java Database Connectivity",
            "Java Data Connection",
            "Java Database Component",
            "Java Data Control"
        ],
        correct: "a"
    },
    {
        question: "Which package contains the core JDBC classes and interfaces?",
        options: [
            "java.util",
            "java.jdbc",
            "java.sql",
            "javax.swing"
        ],
        correct: "c"
    },
    {
        question: "Which of the following is the first step in a basic JDBC program?",
        options: [
            "Create a Connection",
            "Create a Statement",
            "Register the Driver class",
            "Execute the Query"
        ],
        correct: "c"
    },
    {
        question: "Which method is used to register a JDBC driver?",
        options: [
            "DriverManager.registerDriver()",
            "Class.forName()",
            "Both a and b",
            "Driver.register()"
        ],
        correct: "c"
    },
    {
        question: "Which method of the DriverManager class is used to establish a connection to a database?",
        options: [
            "getConnection()",
            "createConnection()",
            "establishConnection()",
            "getDatabase()"
        ],
        correct: "a"
    },
    {
        question: "Which interface is used to execute a static SQL statement and return the results it produces?",
        options: [
            "PreparedStatement",
            "CallableStatement",
            "Statement",
            "ResultSet"
        ],
        correct: "c"
    },
    {
        question: "The executeQuery(String sql) method of the Statement interface returns which object?",
        options: [
            "int",
            "boolean",
            "ResultSet",
            "void"
        ],
        correct: "c"
    },
    {
        question: "Which method is used to execute an INSERT, UPDATE, or DELETE SQL statement?",
        options: [
            "executeQuery()",
            "executeUpdate()",
            "execute()",
            "runQuery()"
        ],
        correct: "b"
    },
    {
        question: "Which type of JDBC driver is also known as the 'Thin Driver' and is written entirely in Java?",
        options: [
            "Type 1",
            "Type 2",
            "Type 3",
            "Type 4"
        ],
        correct: "d"
    },
    {
        question: "The JDBC-ODBC Bridge driver is classified as which type?",
        options: [
            "Type 1",
            "Type 2",
            "Type 3",
            "Type 4"
        ],
        correct: "a"
    },
    {
        question: "Which of the following is a disadvantage of the JDBC-ODBC Bridge driver?",
        options: [
            "It is platform independent.",
            "It requires ODBC drivers to be installed on the client machine.",
            "It offers the best performance.",
            "It is written entirely in Java."
        ],
        correct: "b"
    },
    {
        question: "Which interface represents a precompiled SQL statement that can be executed multiple times efficiently?",
        options: [
            "Statement",
            "PreparedStatement",
            "CallableStatement",
            "ResultSet"
        ],
        correct: "b"
    },
    {
        question: "In a PreparedStatement, what symbol is used as a placeholder for input parameters?",
        options: [
            "&",
            "#",
            "?",
            "@"
        ],
        correct: "c"
    },
    {
        question: "Which method of PreparedStatement is used to set a String value for a specified parameter?",
        options: [
            "setString()",
            "setCharacter()",
            "setVarchar()",
            "putString()"
        ],
        correct: "a"
    },
    {
        question: "Which interface is used to execute SQL stored procedures?",
        options: [
            "Statement",
            "PreparedStatement",
            "CallableStatement",
            "ProcedureStatement"
        ],
        correct: "c"
    },
    {
        question: "Which of the following parameter types can be used with a CallableStatement?",
        options: [
            "IN",
            "OUT",
            "INOUT",
            "All of the above"
        ],
        correct: "d"
    },
    {
        question: "The ResultSet object maintains a cursor. Where does the cursor initially point?",
        options: [
            "To the first row",
            "To the last row",
            "Before the first row",
            "After the last row"
        ],
        correct: "c"
    },
    {
        question: "Which method of the ResultSet interface moves the cursor forward one row?",
        options: [
            "next()",
            "previous()",
            "first()",
            "last()"
        ],
        correct: "a"
    },
    {
        question: "Which constant is used to create a scrollable ResultSet that is insensitive to changes made by others?",
        options: [
            "ResultSet.TYPE_FORWARD_ONLY",
            "ResultSet.TYPE_SCROLL_INSENSITIVE",
            "ResultSet.TYPE_SCROLL_SENSITIVE",
            "ResultSet.CONCUR_READ_ONLY"
        ],
        correct: "b"
    },
    {
        question: "Which concurrency mode in ResultSet allows you to update the data in the result set?",
        options: [
            "CONCUR_READ_ONLY",
            "CONCUR_UPDATABLE",
            "CONCUR_SCROLL_SENSITIVE",
            "CONCUR_SCROLL_INSENSITIVE"
        ],
        correct: "b"
    },
    {
        question: "Which method is used to get the value of a column in the current row as a String?",
        options: [
            "getString()",
            "getVarchar()",
            "fetchString()",
            "readString()"
        ],
        correct: "a"
    },
    {
        question: "What does the getInt(int columnIndex) method of ResultSet do?",
        options: [
            "Gets the number of rows in the result set.",
            "Gets the value of the specified column as an int.",
            "Gets the index of the current row.",
            "Gets the number of columns in the result set."
        ],
        correct: "b"
    },
    {
        question: "Batch processing in JDBC allows you to:",
        options: [
            "Execute multiple SQL statements as a single unit.",
            "Process results faster.",
            "Connect to multiple databases at once.",
            "Create multiple connections."
        ],
        correct: "a"
    },
    {
        question: "Which method is used to add a SQL command to a batch?",
        options: [
            "addSQL()",
            "addCommand()",
            "addBatch()",
            "appendBatch()"
        ],
        correct: "c"
    },
    {
        question: "Which method is used to execute all the SQL statements in a batch?",
        options: [
            "execute()",
            "executeBatch()",
            "runBatch()",
            "processBatch()"
        ],
        correct: "b"
    },
    {
        question: "Transaction management in JDBC ensures which set of properties?",
        options: [
            "ACID (Atomicity, Consistency, Isolation, Durability)",
            "BASE (Basic Availability, Soft state, Eventual consistency)",
            "CRUD (Create, Read, Update, Delete)",
            "SOAP (Simple Object Access Protocol)"
        ],
        correct: "a"
    },
    {
        question: "Which method of Connection is used to disable auto-commit mode?",
        options: [
            "setAutoCommit(false)",
            "autoCommitOff()",
            "disableAutoCommit()",
            "setManualCommit()"
        ],
        correct: "a"
    },
    {
        question: "Which method makes all changes made since the previous commit/rollback permanent?",
        options: [
            "save()",
            "commit()",
            "apply()",
            "makePersistent()"
        ],
        correct: "b"
    },
    {
        question: "Which method undoes all changes made in the current transaction?",
        options: [
            "undo()",
            "cancel()",
            "rollback()",
            "revert()"
        ],
        correct: "c"
    },
    {
        question: "The RowSet interface is a wrapper for which other interface?",
        options: [
            "Statement",
            "Connection",
            "ResultSet",
            "DriverManager"
        ],
        correct: "c"
    },
    {
        question: "Which type of RowSet is connected to the database and is the most similar to a ResultSet?",
        options: [
            "CachedRowSet",
            "WebRowSet",
            "JdbcRowSet",
            "JoinRowSet"
        ],
        correct: "c"
    },
    {
        question: "Which type of RowSet is disconnected and can serialize itself to XML?",
        options: [
            "CachedRowSet",
            "WebRowSet",
            "JdbcRowSet",
            "FilteredRowSet"
        ],
        correct: "b"
    },
    {
        question: "Which method is used to close a JDBC Connection?",
        options: [
            "close()",
            "shutdown()",
            "disconnect()",
            "end()"
        ],
        correct: "a"
    },
    {
        question: "What is the default URL format for connecting to a MySQL database named 'test' on the localhost?",
        options: [
            "jdbc:mysql://localhost/test",
            "jdbc:odbc://localhost/test",
            "jdbc:oracle:thin:@localhost:1521:test",
            "jdbc:sqlserver://localhost:1433;databaseName=test"
        ],
        correct: "a"
    },
    {
        question: "Which JDBC driver type converts JDBC calls directly into the network protocol used by the database?",
        options: [
            "Type 1",
            "Type 2",
            "Type 3",
            "Type 4"
        ],
        correct: "d"
    }
];