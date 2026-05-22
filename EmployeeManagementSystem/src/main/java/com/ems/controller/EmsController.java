package com.ems.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.ems.model.Ems;
import com.ems.service.EmsService;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/employees")
public class EmsController {

    @Autowired
    private EmsService service;

    // Get All Employees
    @GetMapping
    public List<Ems> getAllEmployees() {
        return service.getAllEmployees();
    }

    // Add Employee
    @PostMapping
    public Ems addEmployee(
            @RequestBody Ems employee) {

        return service.saveEmployee(employee);
    }

    // Get Employee By ID
    @GetMapping("/{id}")
    public Optional<Ems> getEmployeeById(
            @PathVariable Long id) {

        return service.getEmployeeById(id);
    }

    // Update Employee
    @PutMapping("/{id}")
    public Ems updateEmployee(
            @PathVariable Long id,
            @RequestBody Ems employee) {

        employee.setId(id);

        return service.saveEmployee(employee);
    }

    // Delete Employee
    @DeleteMapping("/{id}")
    public String deleteEmployee(
            @PathVariable Long id) {

        service.deleteEmployee(id);

        return "Employee Deleted Successfully";
    }
}
