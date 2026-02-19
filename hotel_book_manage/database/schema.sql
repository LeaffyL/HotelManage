-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema hotel_db
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema hotel_db
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `hotel_db` DEFAULT CHARACTER SET utf8 ;
USE `hotel_db` ;

-- -----------------------------------------------------
-- Table `hotel_db`.`users`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `user_name` VARCHAR(50) NOT NULL,
  `password` VARCHAR(100) NOT NULL,
  `phone_num` VARCHAR(20) NULL,
  `role` ENUM('manager', 'merchant') NOT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `user_name_UNIQUE` (`user_name` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`hotels`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`hotels` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `hotel_name` VARCHAR(100) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `star` INT NULL,
  `description` TEXT NULL,
  `image` VARCHAR(255) NULL,
  `status` ENUM('downline', 'online') NULL,
  `merchant_id` INT NOT NULL,
  `rating` FLOAT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_hotel_users_idx` (`merchant_id` ASC) VISIBLE,
  CONSTRAINT `fk_hotel_users`
    FOREIGN KEY (`merchant_id`)
    REFERENCES `hotel_db`.`users` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`rooms`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`rooms` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `room_name` VARCHAR(50) NULL,
  `price` DECIMAL(10,2) NULL,
  `stock` INT NULL,
  `hotel_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_rooms_hotel1_idx` (`hotel_id` ASC) VISIBLE,
  CONSTRAINT `fk_rooms_hotel1`
    FOREIGN KEY (`hotel_id`)
    REFERENCES `hotel_db`.`hotels` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`orders`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`orders` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `check_in` DATE NULL,
  `check_out` DATE NULL,
  `guest_name` VARCHAR(50) NULL,
  `guest_phone` VARCHAR(20) NULL,
  `total_price` DECIMAL(10,2) NULL,
  `status` ENUM('booked', 'cancelled', 'completed') NULL,
  `room_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_orders_rooms1_idx` (`room_id` ASC) VISIBLE,
  CONSTRAINT `fk_orders_rooms1`
    FOREIGN KEY (`room_id`)
    REFERENCES `hotel_db`.`rooms` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`hotel_tags`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`hotel_tags` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(20) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`hotels-hotel_tags`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`hotels-hotel_tags` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `hotel_id` INT NOT NULL,
  `hotel_tag_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_hotels-hotel_tags_hotels1_idx` (`hotel_id` ASC) VISIBLE,
  INDEX `fk_hotels-hotel_tags_hotel_tags1_idx` (`hotel_tag_id` ASC) VISIBLE,
  CONSTRAINT `fk_hotels-hotel_tags_hotels1`
    FOREIGN KEY (`hotel_id`)
    REFERENCES `hotel_db`.`hotels` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_hotels-hotel_tags_hotel_tags1`
    FOREIGN KEY (`hotel_tag_id`)
    REFERENCES `hotel_db`.`hotel_tags` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`room_tags`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`room_tags` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(20) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`rooms-room_tags`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`rooms-room_tags` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `room_tag_id` INT NOT NULL,
  `room_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_rooms-room_tags_room_tags1_idx` (`room_tag_id` ASC) VISIBLE,
  INDEX `fk_rooms-room_tags_rooms1_idx` (`room_id` ASC) VISIBLE,
  CONSTRAINT `fk_rooms-room_tags_room_tags1`
    FOREIGN KEY (`room_tag_id`)
    REFERENCES `hotel_db`.`room_tags` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_rooms-room_tags_rooms1`
    FOREIGN KEY (`room_id`)
    REFERENCES `hotel_db`.`rooms` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `hotel_db`.`images`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `hotel_db`.`images` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `image_url` VARCHAR(255) NOT NULL,
  `room_id` INT NOT NULL,
  INDEX `fk_images_rooms1_idx` (`room_id` ASC) VISIBLE,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_images_rooms1`
    FOREIGN KEY (`room_id`)
    REFERENCES `hotel_db`.`rooms` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
