
const swaggerDocument = {
    openapi: "3.0.0",

    info: {
        title: "Task API",
        version: "1.0.0",
        description: "A simple CRUD API for managing tasks"
    },

    servers: [
        {
            url: "http://localhost:4001"
        }
    ],

    // Reusable schemas
    components: {
        schemas: {
            Task: {
                type: "object",
                properties: {
                    id: {
                        type: "integer",
                        example: 1
                    },
                    title: {
                        type: "string",
                        example: "Learn Express"
                    },
                    done: {
                        type: "boolean",
                        example: false
                    }
                }
            },

            Error: {
                type: "object",
                properties: {
                    error: {
                        type: "string",
                        example: "Task 99 not found"
                    }
                }
            }
        }
    },

    paths: {
        "/tasks": {
            get: {
                summary: "Get all tasks",
                responses: {
                    "200": {
                        description: "List of tasks",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "array",
                                    items: {
                                        $ref: "#/components/schemas/Task"
                                    }
                                }
                            }
                        }
                    }
                }
            },

            post: {
                summary: "Create a task",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                required: ["title"],
                                properties: {
                                    title: {
                                        type: "string",
                                        example: "Learn Express"
                                    }
                                }
                            }
                        }
                    }
                },
                responses: {
                    "201": {
                        description: "Task created",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Task"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Invalid input",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Error"
                                }
                            }
                        }
                    }
                }
            }
        },

        "/tasks/{id}": {
            get: {
                summary: "Get a task by ID",
                parameters: [{
                    name: "id",
                    in: "path",
                    required: true,
                    schema: {
                        type: "integer",
                        minimum: 1
                    }
                }],
                responses: {
                    "200": {
                        description: "Task found",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Task"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Invalid task ID"
                    },
                    "404": {
                        description: "Task not found",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Error"
                                }
                            }
                        }
                    }
                }
            },

            put: {
                summary: "Update a task",
                parameters: [{
                    name: "id",
                    in: "path",
                    required: true,
                    schema: {
                        type: "integer",
                        minimum: 1
                    }
                }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    title: {
                                        type: "string",
                                        example: "Master Express"
                                    },
                                    done: {
                                        type: "boolean",
                                        example: true
                                    }
                                },
                                minProperties: 1
                            }
                        }
                    }
                },
                responses: {
                    "200": {
                        description: "Task updated",
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: "#/components/schemas/Task"
                                }
                            }
                        }
                    },
                    "400": {
                        description: "Invalid input"
                    },
                    "404": {
                        description: "Task not found"
                    }
                }
            },

            delete: {
                summary: "Delete a task",
                parameters: [{
                    name: "id",
                    in: "path",
                    required: true,
                    schema: {
                        type: "integer",
                        minimum: 1
                    }
                }],
                responses: {
                    "204": {
                        description: "Task deleted"
                    },
                    "400": {
                        description: "Invalid task ID"
                    },
                    "404": {
                        description: "Task not found"
                    }
                }
            }
        }
    }
};

module.exports = swaggerDocument;
