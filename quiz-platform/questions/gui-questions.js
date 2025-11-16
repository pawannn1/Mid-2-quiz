const guiQuestions = [
    {
        question: "What does JFC stand for in the context of Java Swing?",
        options: [
            "Java Foundation Classes",
            "Java Framework Components",
            "Java Foundation Components",
            "Java Framework Classes"
        ],
        correct: "a"
    },
    {
        question: "Which package provides classes for Java Swing API?",
        options: [
            "java.awt",
            "java.swing",
            "javax.swing",
            "java.foundation"
        ],
        correct: "c"
    },
    {
        question: "Unlike AWT, Swing components are:",
        options: [
            "Platform-dependent",
            "Heavyweight",
            "Platform-independent",
            "Require native OS resources"
        ],
        correct: "c"
    },
    {
        question: "Which of the following is a key feature of Swing?",
        options: [
            "Native look and feel",
            "Pluggable look and feel",
            "Tight coupling with the OS",
            "Limited components"
        ],
        correct: "b"
    },
    {
        question: "The MVC architecture in Swing loosely stands for:",
        options: [
            "Model, View, Controller",
            "Main, View, Control",
            "Model, Visual, Controller",
            "Main, Visual, Control"
        ],
        correct: "a"
    },
    {
        question: "In the MVC analogy, your playlist of songs represents the:",
        options: [
            "View",
            "Controller",
            "Model",
            "Interface"
        ],
        correct: "c"
    },
    {
        question: "Which of these is a top-level container in Swing?",
        options: [
            "JPanel",
            "JButton",
            "JFrame",
            "JLabel"
        ],
        correct: "c"
    },
    {
        question: "The class at the top of the Swing hierarchy is:",
        options: [
            "java.awt.Component",
            "java.lang.Object",
            "javax.swing.JComponent",
            "java.awt.Container"
        ],
        correct: "a"
    },
    {
        question: "Which class is a lightweight container that is often added inside a JFrame?",
        options: [
            "JWindow",
            "JDialog",
            "JPanel",
            "JApplet"
        ],
        correct: "c"
    },
    {
        question: "What is the real-life analogy for a JFrame?",
        options: [
            "A brick",
            "A wall that holds bricks",
            "A fancy modern house",
            "A temporary pop-up room"
        ],
        correct: "c"
    },
    {
        question: "Which method is used to set the visibility of a component?",
        options: [
            "setSize()",
            "setLayout()",
            "setVisible()",
            "add()"
        ],
        correct: "c"
    },
    {
        question: "Which method is used to add a component to a container?",
        options: [
            "set()",
            "put()",
            "add()",
            "attach()"
        ],
        correct: "c"
    },
    {
        question: "What are the two primary ways to create a frame?",
        options: [
            "Using JPanel or JWindow",
            "By creating an object or by extending the class",
            "Using AWT or Swing",
            "By coding or using an IDE"
        ],
        correct: "b"
    },
    {
        question: "In the code JFrame f = new JFrame();, the frame is created using:",
        options: [
            "Inheritance",
            "Association",
            "Polymorphism",
            "Encapsulation"
        ],
        correct: "b"
    },
    {
        question: "Which method sets the size of a JFrame to 400 pixels wide and 500 pixels high?",
        options: [
            "f.setBounds(400, 500);",
            "f.setSize(400, 500);",
            "f.setDimension(400, 500);",
            "f.resize(400, 500);"
        ],
        correct: "b"
    },
    {
        question: "What does setLayout(null) signify?",
        options: [
            "Uses the default layout manager",
            "Uses a FlowLayout",
            "Uses no layout managers, allowing absolute positioning",
            "Uses a BorderLayout"
        ],
        correct: "c"
    },
    {
        question: "Which of these is NOT a Swing component?",
        options: [
            "JButton",
            "JTextField",
            "JLabel",
            "List"
        ],
        correct: "d"
    },
    {
        question: "A JLabel is used for:",
        options: [
            "Creating a clickable button",
            "Placing text or an image in a container",
            "Providing a pane to select a color",
            "Editing multiple lines of text"
        ],
        correct: "b"
    },
    {
        question: "Which component presents the user with a drop-down menu of choices?",
        options: [
            "JList",
            "JComboBox",
            "JCheckBox",
            "JRadioButton"
        ],
        correct: "b"
    },
    {
        question: "A JPasswordField is a specialized text component for:",
        options: [
            "Editing single-line text",
            "Password entry",
            "Displaying uneditable text",
            "Selecting a file"
        ],
        correct: "b"
    },
    {
        question: "Which component can be in an on (true) or off (false) state and is often used in groups?",
        options: [
            "JButton",
            "JRadioButton",
            "JTextField",
            "JLabel"
        ],
        correct: "b"
    },
    {
        question: "The JColorChooser component is used to:",
        options: [
            "Select a font",
            "Manipulate and select a color",
            "Choose a date",
            "Pick a file"
        ],
        correct: "b"
    },
    {
        question: "Which component is used to switch between a group of components by clicking on a tab?",
        options: [
            "JScrollPane",
            "JTabbedPane",
            "JTree",
            "JTable"
        ],
        correct: "b"
    },
    {
        question: "A JScrollPane is used to:",
        options: [
            "Create a table",
            "Display hierarchical data",
            "Make a scrollable view of a component",
            "Create a toggle button"
        ],
        correct: "c"
    },
    {
        question: "The JTree class is used to display:",
        options: [
            "Tabular data",
            "Tree-structured or hierarchical data",
            "A simple button",
            "A text area"
        ],
        correct: "b"
    },
    {
        question: "Which component is used to display data in rows and columns?",
        options: [
            "JList",
            "JTree",
            "JTable",
            "JTabbedPane"
        ],
        correct: "c"
    },
    {
        question: "A JTextArea allows for the editing of:",
        options: [
            "A single line of text",
            "Password text",
            "Multiple lines of text",
            "Formatted text"
        ],
        correct: "c"
    },
    {
        question: "The ImageIcon class is an implementation of the:",
        options: [
            "Button interface",
            "Icon interface",
            "Image interface",
            "Label interface"
        ],
        correct: "b"
    },
    {
        question: "Which component lets the user select a value by sliding a knob within a bounded interval?",
        options: [
            "JProgressBar",
            "JSlider",
            "JScrollBar",
            "JSpinner"
        ],
        correct: "b"
    },
    {
        question: "JOptionPane is primarily used for:",
        options: [
            "Choosing files",
            "Displaying standard dialog boxes",
            "Creating menus",
            "Drawing graphics"
        ],
        correct: "b"
    },
    {
        question: "The pack() method in a JFrame is used to:",
        options: [
            "Set its size explicitly",
            "Size the frame so all contents are at their preferred size",
            "Minimize the frame",
            "Close the frame"
        ],
        correct: "b"
    },
    {
        question: "What is the purpose of a Layout Manager in Java Swing?",
        options: [
            "To manage the memory of components",
            "To position and size components within a container",
            "To handle user events",
            "To connect to a database"
        ],
        correct: "b"
    },
    {
        question: "Which layout manager is the default for an Applet or Panel?",
        options: [
            "BorderLayout",
            "GridLayout",
            "FlowLayout",
            "CardLayout"
        ],
        correct: "c"
    },
    {
        question: "In FlowLayout, components are arranged:",
        options: [
            "In five regions",
            "In a single row, wrapping to a new row if necessary",
            "In a grid of equal-sized cells",
            "In a stack, one on top of the other"
        ],
        correct: "b"
    },
    {
        question: "Which constant is NOT a field of the FlowLayout class?",
        options: [
            "LEFT",
            "RIGHT",
            "TOP",
            "CENTER"
        ],
        correct: "c"
    },
    {
        question: "How many regions does a BorderLayout divide a container into?",
        options: [
            "3",
            "5",
            "4",
            "7"
        ],
        correct: "b"
    },
    {
        question: "In BorderLayout, each region can contain:",
        options: [
            "Multiple components",
            "Only one component",
            "Only buttons",
            "No components"
        ],
        correct: "b"
    },
    {
        question: "Which region of BorderLayout is typically used for a status bar?",
        options: [
            "NORTH",
            "SOUTH",
            "EAST",
            "CENTER"
        ],
        correct: "b"
    },
    {
        question: "Which layout manager treats each component as a card, showing only one at a time?",
        options: [
            "BoxLayout",
            "GridBagLayout",
            "CardLayout",
            "GroupLayout"
        ],
        correct: "c"
    },
    {
        question: "Which method of CardLayout is used to show the next component?",
        options: [
            "previous()",
            "first()",
            "next()",
            "last()"
        ],
        correct: "c"
    },
    {
        question: "BoxLayout can arrange components along which axis?",
        options: [
            "Only X_AXIS",
            "Only Y_AXIS",
            "Both X_AXIS and Y_AXIS",
            "Only Z_AXIS"
        ],
        correct: "c"
    },
    {
        question: "Which constant in BoxLayout arranges components horizontally?",
        options: [
            "PAGE_AXIS",
            "LINE_AXIS",
            "X_AXIS",
            "Y_AXIS"
        ],
        correct: "c"
    },
    {
        question: "In GridLayout, all components are:",
        options: [
            "Of different sizes",
            "Of the same size",
            "Arranged randomly",
            "Overlapping"
        ],
        correct: "b"
    },
    {
        question: "Which layout manager is the most flexible, allowing components to be of different sizes and placed precisely?",
        options: [
            "FlowLayout",
            "GridLayout",
            "GridBagLayout",
            "BorderLayout"
        ],
        correct: "c"
    },
    {
        question: "GroupLayout groups its components hierarchically using which two group types?",
        options: [
            "HorizontalGroup and VerticalGroup",
            "SequentialGroup and ParallelGroup",
            "PrimaryGroup and SecondaryGroup",
            "MainGroup and SubGroup"
        ],
        correct: "b"
    },
    {
        question: "A SpringLayout arranges components based on:",
        options: [
            "A simple grid",
            "Constraints defining distances between component edges",
            "A sequential flow",
            "A deck of cards"
        ],
        correct: "b"
    },
    {
        question: "Which layout manager is specifically used by JScrollPane?",
        options: [
            "ScrollPaneLayout",
            "BorderLayout",
            "FlowLayout",
            "GridLayout"
        ],
        correct: "a"
    },
    {
        question: "Which layout manager is best for a simple row of components that wraps?",
        options: [
            "BorderLayout",
            "CardLayout",
            "FlowLayout",
            "GridBagLayout"
        ],
        correct: "c"
    },
    {
        question: "An event in Java can be defined as:",
        options: [
            "A new class being created",
            "A change in the state of an object",
            "A method being called",
            "A variable being declared"
        ],
        correct: "b"
    },
    {
        question: "The package that contains various event classes is:",
        options: [
            "java.swing",
            "java.lang",
            "java.awt.event",
            "javax.event"
        ],
        correct: "c"
    },
    {
        question: "Foreground events require:",
        options: [
            "No user interaction",
            "System-level triggers",
            "User interaction",
            "Database access"
        ],
        correct: "c"
    },
    {
        question: "An example of a background event is:",
        options: [
            "A button click",
            "A key press",
            "An OS failure",
            "A mouse movement"
        ],
        correct: "c"
    },
    {
        question: "The three main components of the Java Event Model are:",
        options: [
            "Classes, Objects, Methods",
            "Events, Event Sources, Event Listeners",
            "Frames, Panels, Buttons",
            "Models, Views, Controllers"
        ],
        correct: "b"
    },
    {
        question: "An event source is:",
        options: [
            "The object that handles the event",
            "The object that creates the event listener",
            "The object that generates the event",
            "The class that defines the event"
        ],
        correct: "c"
    },
    {
        question: "For a component to be an event listener, it must first be:",
        options: [
            "Compiled",
            "Registered with an event source",
            "Declared as public",
            "Placed in a container"
        ],
        correct: "b"
    },
    {
        question: "The method to register a keyboard event listener is:",
        options: [
            "addKeyListener()",
            "addKeyboardListener()",
            "setKeyListener()",
            "registerKeyListener()"
        ],
        correct: "a"
    },
    {
        question: "In the Delegation Event Model, the application logic is:",
        options: [
            "Tightly coupled with the UI logic",
            "Separated from the UI logic",
            "Handled by the operating system",
            "Written in native code"
        ],
        correct: "b"
    },
    {
        question: "What is the first step in the event handling summary?",
        options: [
            "The listener method executes",
            "An event object is created",
            "User interaction with a component",
            "The object is passed to the listener method"
        ],
        correct: "c"
    },
    {
        question: "Which event class indicates a component-defined action like a button click?",
        options: [
            "ComponentEvent",
            "ActionEvent",
            "ItemEvent",
            "FocusEvent"
        ],
        correct: "b"
    },
    {
        question: "The AdjustmentEvent is typically emitted by a:",
        options: [
            "Button",
            "Scrollbar",
            "Text Field",
            "Label"
        ],
        correct: "b"
    },
    {
        question: "Which listener interface would you use to know when a component is resized or moved?",
        options: [
            "ContainerListener",
            "FocusListener",
            "ComponentListener",
            "WindowListener"
        ],
        correct: "c"
    },
    {
        question: "A ContainerEvent is generated when:",
        options: [
            "A component gains focus",
            "A key is pressed",
            "A component is added to or removed from a container",
            "A window is closed"
        ],
        correct: "c"
    },
    {
        question: "The FocusListener interface handles events related to:",
        options: [
            "Keyboard focus",
            "Mouse clicks",
            "Window states",
            "Item selection"
        ],
        correct: "a"
    },
    {
        question: "An ItemEvent occurs when:",
        options: [
            "An item is selected or deselected",
            "Text is changed",
            "A mouse wheel is rotated",
            "A window is activated"
        ],
        correct: "a"
    },
    {
        question: "The KeyListener interface handles events from:",
        options: [
            "The mouse",
            "The keyboard",
            "The window",
            "The container"
        ],
        correct: "b"
    },
    {
        question: "Mouse events are handled by which two listener interfaces?",
        options: [
            "MouseListener and MouseMotionListener",
            "MouseClickListener and MouseMoveListener",
            "MouseButtonListener and MouseDragListener",
            "MouseListener and MouseWheelListener"
        ],
        correct: "a"
    },
    {
        question: "The method actionPerformed(ActionEvent e) is declared in which interface?",
        options: [
            "ActionListener",
            "ItemListener",
            "ComponentListener",
            "FocusListener"
        ],
        correct: "a"
    },
    {
        question: "Which method is part of the MouseListener interface?",
        options: [
            "mouseMoved()",
            "mouseDragged()",
            "mouseClicked()",
            "mouseWheelMoved()"
        ],
        correct: "c"
    },
    {
        question: "The windowClosing(WindowEvent e) method is part of which interface?",
        options: [
            "WindowListener",
            "WindowAdapter",
            "ActionListener",
            "ComponentListener"
        ],
        correct: "a"
    },
    {
        question: "What is the main purpose of an Adapter class in Java?",
        options: [
            "To provide a full implementation of an interface",
            "To provide an empty implementation of an interface, reducing coding burden",
            "To replace the listener interface entirely",
            "To generate events automatically"
        ],
        correct: "b"
    },
    {
        question: "Adapter classes are found in which packages?",
        options: [
            "java.lang and java.util",
            "java.awt.event, java.awt.dnd, and javax.swing.event",
            "javax.swing only",
            "java.io and java.net"
        ],
        correct: "b"
    },
    {
        question: "The main drawback of implementing a listener interface directly is:",
        options: [
            "You cannot register with a source",
            "You must implement all methods of the interface, even if unused",
            "It is faster than using an adapter",
            "It does not handle events"
        ],
        correct: "b"
    },
    {
        question: "Which of these is an Adapter class for the WindowListener interface?",
        options: [
            "WindowAdapter",
            "WindowFocusAdapter",
            "WindowStateAdapter",
            "AbstractWindowListener"
        ],
        correct: "a"
    },
    {
        question: "In the provided MouseListenerDemo code, what was the problem?",
        options: [
            "It used an adapter class unnecessarily",
            "It implemented all methods of MouseListener, but most were empty",
            "It did not register the listener",
            "It used the wrong event class"
        ],
        correct: "b"
    },
    {
        question: "Which Adapter class is used for the KeyListener interface?",
        options: [
            "KeyAdapter",
            "KeyboardAdapter",
            "AbstractKeyListener",
            "KeyInputAdapter"
        ],
        correct: "a"
    },
    {
        question: "The DragSourceAdapter is found in which package?",
        options: [
            "java.awt.event",
            "javax.swing.event",
            "java.awt.dnd",
            "java.util.event"
        ],
        correct: "c"
    },
    {
        question: "Using an Adapter class helps to:",
        options: [
            "Increase the reusability of the class",
            "Make the code more complex",
            "Force implementation of all methods",
            "Tightly couple the code"
        ],
        correct: "a"
    },
    {
        question: "In the AdapterClassDemo2 code, which method was overridden from the MouseAdapter class?",
        options: [
            "mousePressed()",
            "mouseReleased()",
            "mouseClicked()",
            "mouseEntered()"
        ],
        correct: "c"
    },
    {
        question: "The primary advantage of the Delegation Event Model is:",
        options: [
            "It requires more code",
            "Application logic is separated from UI logic",
            "It is faster than other models",
            "It only works with AWT components"
        ],
        correct: "b"
    },
    {
        question: "Which method is used to execute an HQL update or delete query?",
        options: [
            "executeQuery()",
            "list()",
            "executeUpdate()",
            "uniqueResult()"
        ],
        correct: "c"
    }
];