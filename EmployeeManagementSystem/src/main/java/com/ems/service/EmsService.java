package com.ems.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ems.model.Ems;
import com.ems.repository.EmsRepository;

import java.util.List;
import java.util.Optional;

@Service
public class EmsService {

    @Autowired
    private EmsRepository repository;

    public List<Ems> getAllEmployees() {
        return repository.findAll();
    }

    public Ems saveEmployee(Ems employee) {
        return repository.save(employee);
    }

    public Optional<Ems> getEmployeeById(Long id) {
        return repository.findById(id);
    }

    public void deleteEmployee(Long id) {
        repository.deleteById(id);
    }
}