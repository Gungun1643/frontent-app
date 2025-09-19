// App.js File
import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import FormControl from "react-bootstrap/FormControl";
import ListGroup from "react-bootstrap/ListGroup";

class App extends Component {
    constructor(props) {
        super(props);

        // Setting up state
        this.state = {
            userInput: "",
            list: [],
        };
    }

    // Set a user input value
    updateInput(value) {
        this.setState({
            userInput: value,
        });
    }

    // Add item if user input in not empty
    addItem() {
        if (this.state.userInput !== "") {
            const userInput = {
                // Add a random id which is used to delete
                id: Math.random(),

                // Add a user value to list
                value: this.state.userInput,
            };

            // Update list
            const list = [...this.state.list];
            list.push(userInput);

            // reset state
            this.setState({
                list,
                userInput: "",
            });
        }
    }

    // Function to delete item from list use id to delete
    deleteItem(key) {
        const list = [...this.state.list];

        // Filter values and leave value which we need to delete
        const updateList = list.filter((item) => item.id !== key);

        // Update list in state
        this.setState({
            list: updateList,
        });
    }

    editItem = (index) => {
      const todos = [...this.state.list];
      const editedTodo = prompt('Edit the todo:');
      if (editedTodo !== null && editedTodo.trim() !== '') {
        let updatedTodos = [...todos]
        updatedTodos[index].value= editedTodo
        this.setState({
          list: updatedTodos,
      });
      }
    }

    render() {
        return (
            <Container fluid className="d-flex flex-column justify-content-center align-items-center" style={{ minHeight: '100vh', width: '100vw', background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)' }}>
                <Row className="w-100 justify-content-center mb-4" style={{ width: '100%' }}>
                    <Col xs={12} md={8} lg={6} className="text-center mx-auto">
                        <h1 className="display-2 fw-bold" style={{ color: '#3b82f6', letterSpacing: '3px', textShadow: '0 4px 16px #e0e7ff' }}>TODO LIST</h1>
                    </Col>
                </Row>
                <Row className="w-100 justify-content-center mb-4" style={{ width: '100%' }}>
                    <Col xs={12} md={8} lg={6} className="mx-auto">
                        <InputGroup className="shadow-lg rounded" style={{ background: '#fff', fontSize: '1.5rem' }}>
                            <FormControl
                                placeholder="Add a new task..."
                                size="lg"
                                value={this.state.userInput}
                                onChange={(item) => this.updateInput(item.target.value)}
                                aria-label="Add something"
                                style={{ borderRadius: '12px 0 0 12px', border: 'none', boxShadow: 'none', background: '#f1f5f9', fontSize: '1.5rem', padding: '1rem' }}
                            />
                            <Button
                                variant="primary"
                                style={{ borderRadius: '0 12px 12px 0', fontWeight: 'bold', letterSpacing: '2px', boxShadow: '0 4px 16px #e0e7ff', fontSize: '1.5rem', padding: '0 2rem' }}
                                onClick={() => this.addItem()}
                            >
                                ADD
                            </Button>
                        </InputGroup>
                    </Col>
                </Row>
                <Row className="w-100 justify-content-center" style={{ width: '100%' }}>
                    <Col xs={12} md={8} lg={6} className="mx-auto">
                        <ListGroup className="shadow-lg rounded" style={{ background: '#fff', fontSize: '1.3rem' }}>
                            {this.state.list.length === 0 && (
                                <ListGroup.Item className="text-center" style={{ color: '#64748b', background: '#f1f5f9', border: 'none', fontStyle: 'italic', fontSize: '1.3rem', padding: '2rem' }}>
                                    No tasks yet. Add your first task!
                                </ListGroup.Item>
                            )}
                            {this.state.list.map((item, index) => (
                                <ListGroup.Item
                                    key={item.id}
                                    className="d-flex align-items-center justify-content-between mb-3"
                                    style={{ fontSize: "1.3rem", padding: "2rem 2.5rem", background: '#f1f5f9', borderRadius: '16px', border: 'none', marginBottom: '18px', boxShadow: '0 4px 16px #e0e7ff' }}
                                    action
                                >
                                    <span style={{ color: '#334155', fontWeight: 600, fontSize: '1.5rem', wordBreak: 'break-word', flex: 1 }}>{item.value}</span>
                                    <span className="d-flex gap-3" style={{ marginLeft: '2rem' }}>
                                        <Button
                                            variant="outline-danger"
                                            size="lg"
                                            style={{ fontWeight: 'bold', borderRadius: '10px', fontSize: '1.2rem', padding: '0.5rem 1.5rem' }}
                                            onClick={() => this.deleteItem(item.id)}
                                        >
                                            Delete
                                        </Button>
                                        <Button
                                            variant="outline-primary"
                                            size="lg"
                                            style={{ fontWeight: 'bold', borderRadius: '10px', fontSize: '1.2rem', padding: '0.5rem 1.5rem' }}
                                            onClick={() => this.editItem(index)}
                                        >
                                            Edit
                                        </Button>
                                    </span>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default App;