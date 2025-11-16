const hibernateQuestions = [
    {
        question: "Hibernate is an:",
        options: [
            "Object-Oriented Programming language",
            "Object-Relational Mapping (ORM) solution for Java",
            "Integrated Development Environment",
            "Web Server"
        ],
        correct: "b"
    },
    {
        question: "Hibernate was created by:",
        options: [
            "Rod Johnson",
            "James Gosling",
            "Gavin King",
            "Christian Bauer"
        ],
        correct: "c"
    },
    {
        question: "Hibernate maps Java classes to:",
        options: [
            "XML files",
            "Database tables",
            "HTML pages",
            "Network sockets"
        ],
        correct: "b"
    },
    {
        question: "What percentage of common data persistence tasks does Hibernate aim to relieve the developer from?",
        options: [
            "50%",
            "75%",
            "85%",
            "95%"
        ],
        correct: "d"
    },
    {
        question: "Hibernate sits between ______ and the database server.",
        options: [
            "Java Objects",
            "The Operating System",
            "The Web Browser",
            "The Compiler"
        ],
        correct: "a"
    },
    {
        question: "Which of these is NOT an advantage of Hibernate?",
        options: [
            "Requires an application server to operate",
            "Provides simple APIs for storing and retrieving objects",
            "Minimizes database access with smart fetching",
            "Provides simple querying of data"
        ],
        correct: "a"
    },
    {
        question: "Hibernate supports which of the following databases?",
        options: [
            "MySQL",
            "Oracle",
            "Microsoft SQL Server",
            "All of the above"
        ],
        correct: "d"
    },
    {
        question: "The first Hibernate object you create in an application is the:",
        options: [
            "SessionFactory Object",
            "Session Object",
            "Configuration Object",
            "Transaction Object"
        ],
        correct: "c"
    },
    {
        question: "The Configuration object provides two key components: Database Connection and:",
        options: [
            "Query Execution",
            "Class Mapping Setup",
            "Transaction Management",
            "Session Management"
        ],
        correct: "b"
    },
    {
        question: "Which files are used for Hibernate configuration?",
        options: [
            "hibernate.properties and hibernate.cfg.xml",
            "web.xml and pom.xml",
            "applicationContext.xml and dispatcher-servlet.xml",
            "jdbc.properties and log4j.xml"
        ],
        correct: "a"
    },
    {
        question: "The SessionFactory object is:",
        options: [
            "Lightweight and created for every interaction",
            "Thread safe and usually created once at application startup",
            "Not required for Hibernate",
            "Used to execute HQL queries"
        ],
        correct: "b"
    },
    {
        question: "How many SessionFactory objects are needed per database?",
        options: [
            "One per thread",
            "One per session",
            "One per database",
            "One per transaction"
        ],
        correct: "c"
    },
    {
        question: "A Session object in Hibernate is used to:",
        options: [
            "Configure the framework",
            "Get a physical connection with the database",
            "Define transaction boundaries",
            "Create mapping files"
        ],
        correct: "b"
    },
    {
        question: "The Session object is:",
        options: [
            "Heavyweight and thread-safe",
            "Lightweight and not thread-safe",
            "Used only for configuration",
            "An optional object"
        ],
        correct: "b"
    },
    {
        question: "Persistent objects are saved and retrieved through a:",
        options: [
            "Configuration Object",
            "SessionFactory Object",
            "Session Object",
            "Transaction Object"
        ],
        correct: "c"
    },
    {
        question: "A Transaction object in Hibernate represents:",
        options: [
            "A unit of work with the database",
            "A mapping between Java and SQL types",
            "A configuration setting",
            "A query statement"
        ],
        correct: "a"
    },
    {
        question: "The Transaction object is:",
        options: [
            "Mandatory",
            "Optional",
            "Only used with JTA",
            "Created by the SessionFactory"
        ],
        correct: "b"
    },
    {
        question: "Query objects in Hibernate can use which languages to retrieve data?",
        options: [
            "Only SQL",
            "Only HQL",
            "SQL or HQL",
            "Only JPQL"
        ],
        correct: "c"
    },
    {
        question: "The Criteria object is used for:",
        options: [
            "Object-oriented criteria queries",
            "Native SQL queries",
            "Configuring the session factory",
            "Managing transactions"
        ],
        correct: "a"
    },
    {
        question: "Which of these is an advantage of Hibernate?",
        options: [
            "It is closed source",
            "It is heavy weight",
            "It provides database independent query (HQL)",
            "It requires manual table creation"
        ],
        correct: "c"
    },
    {
        question: "Hibernate requires mapping information to define the relationship between:",
        options: [
            "Java classes and XML files",
            "Java classes and database tables",
            "Servlets and JSPs",
            "HTML and CSS"
        ],
        correct: "b"
    },
    {
        question: "The hibernate.dialect property is used to:",
        options: [
            "Define the JDBC driver class",
            "Specify the database username",
            "Make Hibernate generate appropriate SQL for the chosen database",
            "Set the database URL"
        ],
        correct: "c"
    },
    {
        question: "O/R Mapping in Hibernate is usually defined in a(n):",
        options: [
            "Java Annotation",
            "XML document",
            "Properties file",
            "JSON file"
        ],
        correct: "b"
    },
    {
        question: "The root element of a Hibernate mapping document is:",
        options: [
            "<hibernate-config>",
            "<hibernate-mapping>",
            "<class-mapping>",
            "<orm-config>"
        ],
        correct: "b"
    },
    {
        question: "The <class> element in a mapping file maps a Java class to a:",
        options: [
            "Java interface",
            "Database table",
            "XML schema",
            "SQL query"
        ],
        correct: "b"
    },
    {
        question: "The <id> element in a mapping file maps the unique ID attribute to the database's:",
        options: [
            "Foreign key",
            "Unique constraint",
            "Primary key",
            "Index"
        ],
        correct: "c"
    },
    {
        question: "The <generator> element within the <id> element is used to:",
        options: [
            "Create the database connection",
            "Generate primary key values automatically",
            "Execute HQL queries",
            "Manage transactions"
        ],
        correct: "b"
    },
    {
        question: "Setting the class attribute of the <generator> element to 'native' lets Hibernate pick between:",
        options: [
            "sequence and table",
            "identity and sequence",
            "increment and assigned",
            "uuid and guid"
        ],
        correct: "b"
    },
    {
        question: "The <property> element is used to map a Java class property to a:",
        options: [
            "Column in the database table",
            "Row in the database table",
            "Primary key",
            "Foreign key"
        ],
        correct: "a"
    },
    {
        question: "Hibernate Annotations club metadata into the:",
        options: [
            "XML file",
            "Properties file",
            "POJO java file",
            "Database table"
        ],
        correct: "c"
    },
    {
        question: "Which annotation marks a class as an entity bean?",
        options: [
            "@Entity",
            "@Table",
            "@Id",
            "@Column"
        ],
        correct: "a"
    },
    {
        question: "The @Table annotation is used to specify the details of the:",
        options: [
            "Java class",
            "Database table",
            "Primary key",
            "Column"
        ],
        correct: "b"
    },
    {
        question: "The primary key of an entity bean is annotated with:",
        options: [
            "@PrimaryKey",
            "@Id",
            "@GeneratedValue",
            "@Column"
        ],
        correct: "b"
    },
    {
        question: "The @GeneratedValue annotation is used to specify the:",
        options: [
            "Table name",
            "Column name",
            "Primary key generation strategy",
            "Data type"
        ],
        correct: "c"
    },
    {
        question: "The @Column annotation is used to specify the details of the:",
        options: [
            "Table",
            "Class",
            "Column",
            "Primary Key"
        ],
        correct: "c"
    },
    {
        question: "Which attribute of the @Column annotation permits the name of the column to be specified?",
        options: [
            "name",
            "length",
            "nullable",
            "unique"
        ],
        correct: "a"
    },
    {
        question: "HQL stands for:",
        options: [
            "High-level Query Language",
            "Hibernate Query Language",
            "Hyper Query Language",
            "Hierarchical Query Language"
        ],
        correct: "b"
    },
    {
        question: "HQL is an:",
        options: [
            "Object-oriented query language",
            "Procedure-oriented query language",
            "Assembly language",
            "Machine language"
        ],
        correct: "a"
    },
    {
        question: "In HQL, instead of a table name, you use the:",
        options: [
            "Database name",
            "Column name",
            "Class name",
            "Primary key name"
        ],
        correct: "c"
    },
    {
        question: "Which of these is an advantage of HQL?",
        options: [
            "It is database dependent",
            "It returns plain data, not objects",
            "It can perform bulk operations",
            "It is case insensitive"
        ],
        correct: "c"
    },
    {
        question: "HQL is ______, whereas SQL is ______.",
        options: [
            "Database dependent, database independent",
            "Object-oriented, not object-oriented",
            "Not object-oriented, object-oriented",
            "A programming language, a query language"
        ],
        correct: "b"
    },
    {
        question: "The executeUpdate() method in HQL is used for:",
        options: [
            "Select queries",
            "Update or delete queries",
            "Insert queries only",
            "Creating tables"
        ],
        correct: "b"
    },
    {
        question: "The list() method in HQL returns the result as a:",
        options: [
            "Set",
            "Map",
            "List",
            "Unique object"
        ],
        correct: "c"
    },
    {
        question: "The setFirstResult(int rowno) method in HQL is used for:",
        options: [
            "Limiting the maximum number of results",
            "Setting the fetch size",
            "Specifying the row number from where to start retrieving records",
            "Executing the query"
        ],
        correct: "c"
    },
    {
        question: "Which HQL query would retrieve all records from the Emp persistent class?",
        options: [
            "select * from Emp",
            "from Emp",
            "get all Emp",
            "list Emp"
        ],
        correct: "b"
    },
    {
        question: "To retrieve records 5 to 10 using HQL pagination, you would use:",
        options: [
            "setFirstResult(5) and setMaxResult(5)",
            "setFirstResult(5) and setMaxResult(10)",
            "setFirstResult(4) and setMaxResult(6)",
            "setFirstResult(1) and setMaxResult(10)"
        ],
        correct: "a"
    },
    {
        question: "The HQL query 'delete from Emp where id=100' is executed using:",
        options: [
            "list()",
            "executeQuery()",
            "executeUpdate()",
            "uniqueResult()"
        ],
        correct: "c"
    },
    {
        question: "The core object that manages the database connection and mapping is the:",
        options: [
            "SessionFactory",
            "Configuration",
            "Session",
            "Transaction"
        ],
        correct: "a"
    },
    {
        question: "Which object is a factory for Session objects?",
        options: [
            "Configuration",
            "SessionFactory",
            "Transaction",
            "Query"
        ],
        correct: "b"
    },
    {
        question: "Which object represents a single-threaded unit of work?",
        options: [
            "Session",
            "SessionFactory",
            "Configuration",
            "Transaction"
        ],
        correct: "a"
    },
    {
        question: "In the Hibernate architecture, JNDI and JTA allow integration with:",
        options: [
            "Desktop applications",
            "J2EE application servers",
            "Mobile applications",
            "Standalone Java applications only"
        ],
        correct: "b"
    },
    {
        question: "The hibernate.connection.driver_class property specifies the:",
        options: [
            "Database URL",
            "JDBC driver class",
            "Database dialect",
            "Username"
        ],
        correct: "b"
    },
    {
        question: "In an annotated class, which annotation would you use on a field to map it to a column named 'first_name'?",
        options: [
            "@Id",
            "@Table(name='first_name')",
            "@Column(name='first_name')",
            "@GeneratedValue"
        ],
        correct: "c"
    },
    {
        question: "The @Entity annotation must be used on a:",
        options: [
            "Interface",
            "Abstract class",
            "POJO class",
            "Final class"
        ],
        correct: "c"
    },
    {
        question: "The default constructor for an @Entity annotated class should have ______ scope.",
        options: [
            "private",
            "public",
            "At least protected",
            "It does not need a constructor"
        ],
        correct: "b"
    },
    {
        question: "The primary purpose of the native generator class is to:",
        options: [
            "Let the database generate the ID",
            "Let Hibernate assign a UUID",
            "Let the application assign the ID",
            "Let Hibernate use a sequence or identity based on the database"
        ],
        correct: "d"
    },
    {
        question: "HQL queries are:",
        options: [
            "Always case-insensitive",
            "Case-sensitive for class and property names",
            "Case-sensitive for SQL keywords only",
            "Compiled to native code"
        ],
        correct: "b"
    },
    {
        question: "Which method is used to bind query parameters in a Hibernate Query?",
        options: [
            "setParameter()",
            "bindValue()",
            "addParameter()",
            "putParameter()"
        ],
        correct: "a"
    },
    {
        question: "The main goal of ORM is to:",
        options: [
            "Replace SQL entirely",
            "Map object-oriented domain models to relational databases",
            "Improve network security",
            "Create graphical user interfaces"
        ],
        correct: "b"
    },
    {
        question: "Which Hibernate object is responsible for checking if a transaction is active?",
        options: [
            "Session",
            "Transaction",
            "SessionFactory",
            "Configuration"
        ],
        correct: "b"
    }
];