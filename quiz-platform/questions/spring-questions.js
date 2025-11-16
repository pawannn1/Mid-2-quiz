const springQuestions = [
    {
        question: "The Spring Framework was developed by:",
        options: [
            "Gavin King",
            "Rod Johnson",
            "James Gosling",
            "Kent Beck"
        ],
        correct: "b"
    },
    {
        question: "Spring enables developers to develop enterprise-class applications using:",
        options: [
            "EJBs",
            "POJOs",
            "Servlets only",
            "Java Applets"
        ],
        correct: "b"
    },
    {
        question: "Spring is often called a 'framework of frameworks' because it provides support to:",
        options: [
            "Only Hibernate",
            "Only Struts",
            "Various frameworks like Struts, Hibernate, etc.",
            "Only JavaFX"
        ],
        correct: "c"
    },
    {
        question: "Which of these is NOT a module of the Spring Framework?",
        options: [
            "IOC",
            "AOP",
            "Swing",
            "DAO"
        ],
        correct: "c"
    },
    {
        question: "The Core Container of Spring consists of the Core, Beans, Context, and:",
        options: [
            "AOP",
            "SpEL",
            "ORM",
            "Web"
        ],
        correct: "b"
    },
    {
        question: "The Bean module provides the:",
        options: [
            "BeanFactory",
            "ApplicationContext",
            "DispatcherServlet",
            "ViewResolver"
        ],
        correct: "a"
    },
    {
        question: "The SpEL module provides a powerful:",
        options: [
            "Expression language",
            "Database connection pool",
            "Template engine",
            "Logging framework"
        ],
        correct: "a"
    },
    {
        question: "The JDBC module in Spring provides:",
        options: [
            "A JDBC-abstraction layer",
            "A new database engine",
            "A replacement for SQL",
            "A graphical tool for queries"
        ],
        correct: "a"
    },
    {
        question: "The ORM module provides integration layers for which of the following?",
        options: [
            "Hibernate",
            "JPA",
            "iBatis",
            "All of the above"
        ],
        correct: "d"
    },
    {
        question: "The Transaction module supports:",
        options: [
            "Only programmatic transaction management",
            "Only declarative transaction management",
            "Both programmatic and declarative transaction management",
            "Only manual transaction management"
        ],
        correct: "c"
    },
    {
        question: "The Web-MVC module contains Spring's implementation of:",
        options: [
            "The Model-View-Controller pattern",
            "The Singleton pattern",
            "The Factory pattern",
            "The Observer pattern"
        ],
        correct: "a"
    },
    {
        question: "The AOP module provides:",
        options: [
            "Aspect-oriented programming implementation",
            "Object-relational mapping",
            "Database connection pooling",
            "Web service creation"
        ],
        correct: "a"
    },
    {
        question: "Which module provides integration with AspectJ?",
        options: [
            "AOP",
            "Aspects",
            "Instrumentation",
            "Messaging"
        ],
        correct: "b"
    },
    {
        question: "The Messaging module provides support for:",
        options: [
            "STOMP",
            "SMTP",
            "FTP",
            "HTTP only"
        ],
        correct: "a"
    },
    {
        question: "Which of these is an advantage of Spring?",
        options: [
            "Tight Coupling",
            "Predefined Templates for JDBC, Hibernate, etc.",
            "Difficult to test",
            "Heavyweight"
        ],
        correct: "b"
    },
    {
        question: "Spring's Dependency Injection promotes:",
        options: [
            "Tight Coupling",
            "Loose Coupling",
            "No Coupling",
            "Static Coupling"
        ],
        correct: "b"
    },
    {
        question: "Spring is considered lightweight because of its:",
        options: [
            "POJO implementation",
            "EJB dependency",
            "Large file size",
            "Complex configuration"
        ],
        correct: "a"
    },
    {
        question: "Which container is the simplest, providing basic support for DI?",
        options: [
            "ApplicationContext",
            "BeanFactory",
            "WebApplicationContext",
            "ServletContext"
        ],
        correct: "b"
    },
    {
        question: "The ApplicationContext container adds enterprise-specific functionality like:",
        options: [
            "Resolving textual messages from properties files",
            "Basic dependency injection only",
            "Direct database access",
            "Generating Java source code"
        ],
        correct: "a"
    },
    {
        question: "Inversion of Control (IoC) and Dependency Injection (DI) are used to:",
        options: [
            "Increase dependency in the code",
            "Remove dependency from the programming code",
            "Make code harder to test",
            "Create tighter coupling"
        ],
        correct: "b"
    },
    {
        question: "In the example Employee(Address address){ this.address=address; }, what is being demonstrated?",
        options: [
            "Tight Coupling",
            "Dependency Injection via Constructor",
            "Setter Injection",
            "No Injection"
        ],
        correct: "b"
    },
    {
        question: "The Spring IoC container injects dependencies based on:",
        options: [
            "Metadata provided by XML or annotations",
            "Hard-coded values in the class",
            "Random selection",
            "The operating system"
        ],
        correct: "a"
    },
    {
        question: "An advantage of Dependency Injection is that it makes code:",
        options: [
            "Easier to maintain",
            "Harder to test",
            "More tightly coupled",
            "Run slower"
        ],
        correct: "a"
    },
    {
        question: "The two major variants of Dependency Injection are:",
        options: [
            "Interface-based and Class-based",
            "Constructor-based and Setter-based",
            "Public and Private",
            "Static and Dynamic"
        ],
        correct: "b"
    },
    {
        question: "Constructor-based injection is used for:",
        options: [
            "Optional dependencies",
            "Mandatory dependencies",
            "Both mandatory and optional",
            "Only for primitive types"
        ],
        correct: "b"
    },
    {
        question: "In the Spring MVC pattern, the 'M' stands for:",
        options: [
            "Main",
            "Model",
            "Module",
            "Manager"
        ],
        correct: "b"
    },
    {
        question: "In Spring MVC, the 'V' (View) could be a:",
        options: [
            "JSP",
            "Java Bean",
            "Controller class",
            "Service class"
        ],
        correct: "a"
    },
    {
        question: "In Spring MVC, the 'C' (Controller) is typically a class that implements the:",
        options: [
            "Controller interface",
            "Model interface",
            "View interface",
            "Servlet interface"
        ],
        correct: "a"
    },
    {
        question: "The first step in the Spring MVC lifecycle is:",
        options: [
            "The Controller processes the request",
            "The DispatcherServlet creates a container",
            "An incoming HTTP request is mapped to the DispatcherServlet",
            "The View is rendered"
        ],
        correct: "c"
    },
    {
        question: "The DispatcherServlet finds its configuration file using the naming convention:",
        options: [
            "servletname.xml",
            "servletname-servlet.xml",
            "web-servlet.xml",
            "spring-config.xml"
        ],
        correct: "b"
    },
    {
        question: "In Spring MVC, the Controller returns a ______ to the container.",
        options: [
            "String",
            "ModelAndView",
            "HttpServletResponse",
            "ViewResolver"
        ],
        correct: "b"
    },
    {
        question: "The object that forms the backbone of your application and is managed by the Spring IoC container is called a:",
        options: [
            "Bean",
            "Component",
            "Module",
            "Service"
        ],
        correct: "a"
    },
    {
        question: "Configuration metadata for a bean tells the container:",
        options: [
            "How to create a bean",
            "Bean's lifecycle details",
            "Bean's dependencies",
            "All of the above"
        ],
        correct: "d"
    },
    {
        question: "To define setup and teardown for a bean, you use the init-method and destroy-method parameters in the:",
        options: [
            "<bean> tag",
            "<context> tag",
            "<aop> tag",
            "<mvc> tag"
        ],
        correct: "a"
    },
    {
        question: "A bean that is defined within the scope of another bean is called a(n):",
        options: [
            "Alias bean",
            "Inner bean",
            "Prototype bean",
            "Singleton bean"
        ],
        correct: "b"
    },
    {
        question: "When using an inner bean configuration, the inner bean:",
        options: [
            "Must have a unique ID",
            "Does not require an ID",
            "Must be a singleton",
            "Cannot have properties"
        ],
        correct: "b"
    },
    {
        question: "The <alias> tag is used to:",
        options: [
            "Create a new bean",
            "Destroy a bean",
            "Give a second name to a bean",
            "Define the scope of a bean"
        ],
        correct: "c"
    },
    {
        question: "If no scope is specified for a bean, it defaults to:",
        options: [
            "prototype",
            "request",
            "session",
            "singleton"
        ],
        correct: "d"
    },
    {
        question: "Which scope returns a new bean instance each time it is requested?",
        options: [
            "singleton",
            "prototype",
            "request",
            "global-session"
        ],
        correct: "b"
    },
    {
        question: "The @Configuration annotation is used:",
        options: [
            "At the field level",
            "In classes that define beans",
            "On the main method",
            "On XML configuration files"
        ],
        correct: "b"
    },
    {
        question: "The @Bean annotation is used:",
        options: [
            "At the class level",
            "In method level within a @Configuration class",
            "On interface definitions",
            "On property fields"
        ],
        correct: "b"
    },
    {
        question: "The @Value annotation is used to inject:",
        options: [
            "Other beans",
            "Default values or parameters",
            "AOP aspects",
            "Database connections"
        ],
        correct: "b"
    },
    {
        question: "AOP stands for:",
        options: [
            "Aspect-Oriented Programming",
            "Application-Oriented Protocol",
            "Advanced Object Programming",
            "Asynchronous Operation Processing"
        ],
        correct: "a"
    },
    {
        question: "The key unit of modularity in AOP is the:",
        options: [
            "Class",
            "Object",
            "Aspect",
            "Method"
        ],
        correct: "c"
    },
    {
        question: "A crosscutting concern is a concern that:",
        options: [
            "Affects only one module",
            "Cuts across multiple modules (e.g., logging, security)",
            "Is the core business logic",
            "Is handled by the database"
        ],
        correct: "b"
    },
    {
        question: "In Spring AOP, a join point always represents a:",
        options: [
            "Field access",
            "Method execution",
            "Object creation",
            "Exception handling"
        ],
        correct: "b"
    },
    {
        question: "The action taken by an aspect at a particular join point is called:",
        options: [
            "A pointcut",
            "An advice",
            "An introduction",
            "Weaving"
        ],
        correct: "b"
    },
    {
        question: "A predicate that matches join points is called a:",
        options: [
            "Advice",
            "Pointcut",
            "Aspect",
            "Weaver"
        ],
        correct: "b"
    },
    {
        question: "Which type of advice surrounds a join point and is the most powerful?",
        options: [
            "Before advice",
            "After returning advice",
            "After throwing advice",
            "Around advice"
        ],
        correct: "d"
    },
    {
        question: "The MethodInterceptor interface is used for which type of advice?",
        options: [
            "Before",
            "After Returning",
            "Around",
            "After Throwing"
        ],
        correct: "c"
    },
    {
        question: "Spring provides a consistent abstraction for transaction management that supports:",
        options: [
            "Only programmatic transactions",
            "Only declarative transactions",
            "Both programmatic and declarative transactions",
            "Only manual transactions"
        ],
        correct: "c"
    },
    {
        question: "The DAO support in Spring makes it easy to work with data access technologies like:",
        options: [
            "JDBC",
            "Hibernate",
            "JPA",
            "All of the above"
        ],
        correct: "d"
    },
    {
        question: "The @Repository annotation is used on:",
        options: [
            "Service classes",
            "Controller classes",
            "DAO or Repository classes",
            "Model classes"
        ],
        correct: "c"
    },
    {
        question: "Autowiring in Spring enables you to:",
        options: [
            "Inject object dependency implicitly",
            "Inject primitive and string values implicitly",
            "Manually write all dependency injection code",
            "Create new instances of the Spring container"
        ],
        correct: "a"
    },
    {
        question: "A disadvantage of Autowiring is:",
        options: [
            "It requires more code",
            "It gives the programmer less control",
            "It only works with primitive values",
            "It is slower than manual wiring"
        ],
        correct: "b"
    },
    {
        question: "CRUD operations stand for:",
        options: [
            "Create, Read, Update, Delete",
            "Calculate, Render, Update, Deploy",
            "Configure, Run, Use, Debug",
            "Create, Render, Upload, Download"
        ],
        correct: "a"
    },
    {
        question: "The JdbcTemplate helps to avoid writing code for:",
        options: [
            "Business logic",
            "Exception handling, creating connections, etc.",
            "Defining POJOs",
            "Creating XML files"
        ],
        correct: "b"
    },
    {
        question: "Which of the following is a Spring container?",
        options: [
            "BeanFactory",
            "ApplicationContext",
            "Both a and b",
            "Neither a nor b"
        ],
        correct: "c"
    },
    {
        question: "The life cycle of a Spring bean is managed by the:",
        options: [
            "Garbage Collector",
            "Java Virtual Machine",
            "Spring IoC Container",
            "Operating System"
        ],
        correct: "c"
    },
    {
        question: "The @ComponentScan annotation is used to:",
        options: [
            "Define a bean",
            "Specify the base packages for component scanning",
            "Inject values into fields",
            "Configure AOP aspects"
        ],
        correct: "b"
    }
];