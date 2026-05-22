package com.ems.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ems.model.Ems;

public interface EmsRepository
        extends JpaRepository<Ems, Long> {

}