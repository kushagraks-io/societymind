package com.societymind.backend.controller;

import com.societymind.backend.model.Notice;
import com.societymind.backend.repository.NoticeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notices")
@CrossOrigin(origins = "http://localhost:3000")
public class NoticeController {

    @Autowired
    private NoticeRepository noticeRepository;

    @GetMapping
    public List<Notice> getAllNotices() {
        List<Notice> list = noticeRepository.findAll();
        if (list.isEmpty()) {
            noticeRepository.save(new Notice("Annual General Meeting (AGM)", "The annual general meeting is scheduled for July 25th at 10:00 AM in the clubhouse. All members are requested to attend.", "MC Secretary"));
            noticeRepository.save(new Notice("Elevator Maintenance Schedule", "Elevator A will be shut down for preventive maintenance on July 19th from 2:00 PM to 5:00 PM.", "Building Admin"));
            return noticeRepository.findAll();
        }
        return list;
    }

    @PostMapping
    public ResponseEntity<Notice> createNotice(@RequestBody Notice notice) {
        Notice saved = noticeRepository.save(notice);
        return ResponseEntity.ok(saved);
    }
}
