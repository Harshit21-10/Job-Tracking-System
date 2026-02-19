package com.jobtracker.backend.controller;

import com.jobtracker.backend.model.JobApplication;
import com.jobtracker.backend.repository.JobApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    private JobApplicationRepository jobRepo;

    @PostMapping
    public ResponseEntity<JobApplication> addJob(@RequestBody JobApplication job) {
        return ResponseEntity.ok(jobRepo.save(job));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<JobApplication>> getUserJobs(@PathVariable Long userId) {
        return ResponseEntity.ok(jobRepo.findByUserId(userId));
    }
}

