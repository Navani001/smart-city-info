-- CreateTable
CREATE TABLE `cities` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `state` VARCHAR(100) NULL,
    `country` VARCHAR(100) NOT NULL,
    `description` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `locations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `cityId` INTEGER NOT NULL,
    `type` ENUM('ATTRACTION', 'SCHOOL', 'HOSPITAL') NOT NULL,
    `name` VARCHAR(200) NOT NULL,
    `rating` DOUBLE NOT NULL DEFAULT 0,
    `address` VARCHAR(500) NOT NULL,
    `distance` VARCHAR(50) NULL,
    `phone` VARCHAR(50) NULL,
    `website` VARCHAR(255) NULL,
    `description` TEXT NULL,
    `imageUrl` VARCHAR(500) NULL,
    `openingHours` VARCHAR(100) NULL,
    `category` VARCHAR(100) NULL,
    `entryFee` VARCHAR(50) NULL,
    `bestTime` VARCHAR(50) NULL,
    `visitors` VARCHAR(100) NULL,
    `highlights` JSON NULL,
    `schoolType` VARCHAR(50) NULL,
    `established` VARCHAR(50) NULL,
    `students` VARCHAR(50) NULL,
    `facilities` JSON NULL,
    `emergency` VARCHAR(50) NULL,
    `hospitalType` VARCHAR(100) NULL,
    `beds` VARCHAR(50) NULL,
    `availability` VARCHAR(50) NULL,
    `specialties` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `locations_cityId_idx`(`cityId`),
    INDEX `locations_type_idx`(`type`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `locations` ADD CONSTRAINT `locations_cityId_fkey` FOREIGN KEY (`cityId`) REFERENCES `cities`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
